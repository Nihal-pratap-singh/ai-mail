
const axios = require('axios');
const EmailHistory = require('../models/EmailHistory');

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'openai/gpt-oss-120b';

// Generate cold emails
exports.generateEmail = async (req, res) => {
  try {
    const { prompt } = req.body || {};

    // Validate prompt
    if (typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a prompt.',
      });
    }

    if (prompt.trim().length > 5000) {
      return res.status(400).json({
        success: false,
        message: 'Prompt cannot exceed 5000 characters.',
      });
    }

    // Validate authenticated user
    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: 'Please log in to generate emails.',
      });
    }

    // Validate Groq API key
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      console.error('GROQ_API_KEY is missing.');

      return res.status(500).json({
        success: false,
        message: 'AI service is not configured.',
      });
    }

    const systemPrompt = `
You are a professional B2B cold-email copywriter.

Create ethical, personalized business outreach messages.
Use only facts provided by the user. Do not invent company details,
previous relationships, results, or promises. Use placeholders for missing details.

Return a single valid JSON object with these four string properties:
{
  "subject": "A concise email subject",
  "emailBody": "A professional cold email with a clear call to action",
  "linkedInDM": "A concise LinkedIn direct message",
  "followUpEmail": "A polite follow-up email"
}

All four properties must contain strings.
Return JSON only, without Markdown fences or explanations.
`;

    // Call Groq. JSON mode is intentionally not enabled.
    const aiResponse = await axios.post(
      GROQ_URL,
      {
        model: GROQ_MODEL,
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content:
              'Generate business outreach messages for this request:\n' +
              prompt.trim(),
          },
        ],
        temperature: 0.4,
        max_tokens: 1800,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 60000,
      }
    );

    const choice = aiResponse.data?.choices?.[0];
    const generatedText = choice?.message?.content;

    console.log('AI finish reason:', choice?.finish_reason);
    console.log(
      'AI response length:',
      typeof generatedText === 'string' ? generatedText.length : 0
    );

    if (typeof generatedText !== 'string' || !generatedText.trim()) {
      return res.status(502).json({
        success: false,
        message: 'The AI returned an empty response. Please try again.',
      });
    }

    const text = generatedText.trim();

    // Handle refusal responses
    if (
      choice?.message?.refusal ||
      /^(i am sorry|i'm sorry|i cannot|i can't|i am unable|i'm unable)\b/i.test(
        text
      )
    ) {
      console.error('Groq returned a refusal response.');

      return res.status(502).json({
        success: false,
        message:
          'The AI could not fulfill this request. Try a specific business outreach prompt.',
      });
    }

    // Remove optional Markdown code fences
    const cleanedText = text
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    let parsed;

    try {
      parsed = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('AI JSON parsing failed:', parseError.message);

      return res.status(502).json({
        success: false,
        message:
          'The AI returned an invalid format. Please try generating the email again.',
      });
    }

    if (
      !parsed ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed)
    ) {
      return res.status(502).json({
        success: false,
        message: 'The AI response has an invalid format.',
      });
    }

    // Normalize the AI response
    const emailData = {
      subject:
        typeof parsed.subject === 'string' ? parsed.subject.trim() : '',
      emailBody:
        typeof parsed.emailBody === 'string'
          ? parsed.emailBody.trim()
          : '',
      linkedInDM:
        typeof parsed.linkedInDM === 'string'
          ? parsed.linkedInDM.trim()
          : '',
      followUpEmail:
        typeof parsed.followUpEmail === 'string'
          ? parsed.followUpEmail.trim()
          : '',
    };

    if (!emailData.subject || !emailData.emailBody) {
      return res.status(502).json({
        success: false,
        message: 'The AI did not generate a complete email.',
      });
    }

    // Your EmailHistory schema requires all four text fields.
    if (!emailData.linkedInDM) {
      emailData.linkedInDM =
        'Hi [Name], I would love to connect and discuss a potential business opportunity.';
    }

    if (!emailData.followUpEmail) {
      emailData.followUpEmail =
        'Hi [Name], I wanted to follow up on my previous message. Would you be available for a brief conversation?';
    }

    // Save to MongoDB using the correct userId field
    const historyEntry = await EmailHistory.create({
      userId: req.user._id,
      prompt: prompt.trim(),
      subject: emailData.subject,
      emailBody: emailData.emailBody,
      linkedInDM: emailData.linkedInDM,
      followUpEmail: emailData.followUpEmail,
    });

    return res.status(200).json({
      success: true,
      message: 'Email generated successfully.',
      data: emailData,
      historyEntry,
    });
  } catch (error) {
    console.error(
      'AI Generation Error:',
      error.response?.data || error.message
    );

    const status = error.response?.status;

    if (status === 429) {
      return res.status(429).json({
        success: false,
        message: 'Groq rate limit reached. Please try again later.',
      });
    }

    if (status === 401 || status === 403) {
      return res.status(502).json({
        success: false,
        message: 'Groq authorization failed. Check your API key.',
      });
    }

    if (status === 400 || status === 404) {
      return res.status(502).json({
        success: false,
        message:
          error.response?.data?.error?.message ||
          'Groq rejected the request. Check the model and API configuration.',
      });
    }

    if (error.code === 'ECONNABORTED') {
      return res.status(504).json({
        success: false,
        message: 'The AI request timed out. Please try again.',
      });
    }

    if (error.name === 'ValidationError') {
      return res.status(500).json({
        success: false,
        message: 'MongoDB rejected the email history data.',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to generate or save the email.',
    });
  }
};

// Get the logged-in user's email history
exports.getHistory = async (req, res) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: 'Please log in to view your history.',
      });
    }

    const history = await EmailHistory.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    console.error('Get Email History Error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve email history.',
    });
  }
};
