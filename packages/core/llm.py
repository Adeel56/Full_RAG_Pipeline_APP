import os
from openai import AsyncOpenAI
from tenacity import retry, wait_random_exponential, stop_after_attempt

class LLMClient:
    def __init__(self, provider: str = "openrouter", model_name: str = "google/gemini-2.5-flash", api_key: str = None):
        self.provider = provider
        self.model_name = model_name
        
        if self.provider == "openrouter":
            self.client = AsyncOpenAI(
                base_url="https://openrouter.ai/api/v1",
                api_key=api_key or os.getenv("OPENROUTER_API_KEY", "dummy-key")
            )
        elif self.provider == "ollama":
            self.client = AsyncOpenAI(
                base_url="http://localhost:11434/v1",
                api_key="ollama" # Ollama doesn't require an API key, but SDK expects a string
            )
        else:
            raise ValueError(f"Unsupported LLM provider: {provider}")

    @retry(wait=wait_random_exponential(min=1, max=20), stop=stop_after_attempt(3))
    async def generate(self, prompt: str, system_prompt: str = "You are a helpful AI assistant.", response_format=None) -> str:
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": prompt}
        ]
        
        kwargs = {
            "model": self.model_name,
            "messages": messages,
        }
        if response_format and self.provider != "ollama":
            # Ollama JSON mode handling might differ, but assuming standard for now
            kwargs["response_format"] = response_format

        response = await self.client.chat.completions.create(**kwargs)
        return response.choices[0].message.content

def get_llm_client(user_id: int = None) -> LLMClient:
    """
    Factory function to get the correct LLM client for a user.
    In a real app, it fetches from UserSettings and decrypts the API key.
    """
    # Mock dynamic fetching:
    return LLMClient(provider="openrouter", model_name="google/gemini-2.5-flash")

