const API_KEY = "21d7bcc298msh25abdce32868d91p1a9c75jsn28de2de08e91";
const API_HOST = "google-translate113.p.rapidapi.com";

// Function to fetch supported languages from the Google Translate API
// It returns a list of languages that can be used for translation.
export async function fetchSupportedLanguages() {
  // url is the endpoint for fetching supported languages
  // It returns an array of languages with their codes and names.
  const url =
    "https://google-translate113.p.rapidapi.com/api/v1/translator/support-languages";
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": API_KEY,
      "x-rapidapi-host": API_HOST,
    },
  };
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error("Failed to fetch languages");
    const result = await response.json();
    // result is an array of { code: 'en', language: 'English' }
    // console.log(result);
    return result;
  } catch (error) {
    throw error;
  }
}

// Function to translate text from one language to another
// It takes the source language, target language, and text to be translated as parameters.
export async function translateText({ from, to, text }) {
  //url is the for translating text
  // It includes the source language, target language, and text to be translated.
  const url =
    "https://google-translate113.p.rapidapi.com/api/v1/translator/text";
  const options = {
    method: "POST",
    headers: {
      "x-rapidapi-key": API_KEY,
      "x-rapidapi-host": API_HOST,
      "Content-Type": "application/json",
    },
    // The body of the request contains the source language, target language, and text to be translated.
    // It is sent as a JSON string.
    body: JSON.stringify({ from, to, text }),
  };
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error("Failed to translate text");
    const result = await response.json();
    // result.trans contains the translated text
    // console.log(result);

    return result;
  } catch (error) {
    throw error;
  }
}
