
import { Destination } from "./destinations";

export const generateLocalExplanation = (destination: Destination, answers: Record<number, string>) => {
  const parts = [];
  
  // Intro based on the "Experience" (Q1)
  const experience = answers[1];
  if (experience === "culture") parts.push("Votre quête de richesse culturelle");
  else if (experience === "adventure") parts.push("Votre soif d'aventure");
  else if (experience === "elegance") parts.push("Votre goût pour le raffinement");
  else parts.push("Votre profil");

  // Middle based on "Nature/Urban" (Q3)
  const preference = answers[3];
  if (preference === "urban") parts.push("s'accorde parfaitement avec l'énergie urbaine");
  else if (preference === "wild") parts.push("trouvera un écho dans la nature brute");
  else if (preference === "art") parts.push("sera comblée par la dimension artistique");

  // Connection to destination
  const connection = `de ${destination.title}`;
  
  // Specific ending based on Destination + Activity (Q4)
  let specific = "";
  const activity = answers[4];
  
  // Logic for specific combinations
  if (destination.slug === "woodstock-1969") {
    if (activity === "party") specific = ". L'atmosphère festive et musicale est exactement ce qu'il vous faut.";
    else if (activity === "nature") specific = ". Le cadre en plein air et l'esprit de liberté vous correspondent.";
    else specific = ". Une expérience humaine et culturelle inoubliable vous attend.";
  } else if (destination.slug === "paris-1889") {
    specific = ". La Tour Eiffel et l'Exposition Universelle sont l'apogée de cette époque.";
  } else if (destination.slug === "cretaceous") {
    specific = ". Rien ne vaut le frisson de côtoyer les géants de la préhistoire.";
  } else {
    specific = ". Ce voyage vous offrira l'immersion dont vous rêvez.";
  }

  return `${parts.join(" ")} ${connection}${specific}`;
};

export const generateOpenAIExplanation = async (apiKey: string, destination: Destination, answers: Record<number, string>) => {
  try {
    const prompt = `
      Agis comme un guide de voyage temporel expert.
      L'utilisateur a choisi ces préférences :
      - Style: ${answers[1]}
      - Période: ${answers[2]}
      - Environnement: ${answers[3]}
      - Activité: ${answers[4]}
      
      La destination recommandée est : ${destination.title} (${destination.era}).
      Description de la destination : ${destination.description}
      
      Rédige un court paragraphe (2-3 phrases) expliquant pourquoi cette destination est PARFAITE pour cet utilisateur spécifiquement, en liant ses réponses aux points forts du voyage. Ton ton doit être inspirant et professionnel.
    `;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 150
      })
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    return data.choices[0].message.content;
  } catch (error) {
    console.error("AI Generation failed:", error);
    return null; // Fallback to local
  }
};
