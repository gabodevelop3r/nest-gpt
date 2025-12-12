import OpenAI from 'openai';

interface Options {
  prompt: string;
}
interface Response {
  user_score: number;
  errors: string[];
  message: string;
}

export const orthographyUseCase = async (openai: OpenAI, options: Options): Promise<Response> => {
  const { prompt } = options;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    temperature: 0.3,
    max_completion_tokens: 150,
    messages: [
      {
        role: 'system',
        content: `
          Te enviaré un texto en español y deberás corregir su ortografía y gramática, considerando mayúsculas, comas, acentos y puntos. Las palabras usadas deben existir en el diccionario de la Real Academia Española.
          Solo responderás con el texto corregido, sin explicaciones adicionales.
          Debes responder en formato JSON y entregar un porcentaje de acierto del usuario.
          Si no hay errores, deberás retornar un mensaje de felicitaciones y también explicar por qué no hay errores.

          Ejemplo de respuesta:
          {
            "user_score": 92,
            "errors": ["comó → cómo"],
            "message": "Buen trabajo. Solo tuviste un error menor."
          }

          `
      },
      {
        role: 'user',
        content: prompt
      }
    ]
  });

  console.log(prompt, completion);

  const response: Response = JSON.parse(completion.choices[0].message.content);

  return response;
};
