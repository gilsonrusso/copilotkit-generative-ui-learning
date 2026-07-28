import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_openai import ChatOpenAI

def get_llm(provider: str = None):
    """
    Returns an LLM instance based on the provider.
    
    If provider is not passed, it reads the 'LLM_PROVIDER' environment variable.
    Defaults to 'gemini' if no environment variable or provider is specified.
    """
    if not provider:
        provider = os.environ.get("LLM_PROVIDER", "gemini").lower()
    else:
        provider = provider.lower()

    if provider in ("gemini", "google"):
        gemini_model = os.environ.get("GEMINI_MODEL", "gemini-1.5-flash")
        gemini_api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
        if not gemini_api_key:
            raise ValueError(
                "GEMINI_API_KEY or GOOGLE_API_KEY environment variable is not set. "
                "Please set it to use the Gemini provider."
            )
        return ChatGoogleGenerativeAI(
            model=gemini_model,
            api_key=gemini_api_key,
        )

    elif provider in ("openai",):
        openai_model = os.environ.get("OPENAI_MODEL", "gpt-4o")
        openai_api_key = os.environ.get("OPENAI_API_KEY")
        if not openai_api_key:
            raise ValueError(
                "OPENAI_API_KEY environment variable is not set. "
                "Please set it to use the OpenAI provider."
            )
        return ChatOpenAI(
            model=openai_model,
            api_key=openai_api_key,
        )

    else:
        raise ValueError(
            f"Unsupported LLM provider: '{provider}'. "
            "Supported providers are 'gemini'/'google' and 'openai'."
        )
