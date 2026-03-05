import Groq from "groq-sdk";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function generateInsights(plot, reviews) {

  const prompt = `
Summarize the movie plot in 3 sentences.

Then summarize the audience opinion from the reviews.

Also classify the sentiment as Positive, Mixed, or Negative.

Plot:
${plot}

Reviews:
${reviews.join("\n")}
`;

  const completion = await client.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  });

  return completion.choices[0].message.content;
}