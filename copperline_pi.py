from dataclasses import replace

from harbor.agents.installed.pi import Pi


class CopperlinePi(Pi):
    @property
    def model_connection(self):
        connection = super().model_connection
        extra_env = dict(connection.env)

        google_key = self._get_env("GEMINI_API_KEY_2")
        if google_key:
            extra_env["GEMINI_API_KEY"] = google_key

        return replace(connection, env=extra_env)

    def build_cli_flags(self) -> str:
        existing_flags = super().build_cli_flags()
        extra_flags = (
            "--agent-dir /root/.pi/agent "
            "--extension /work/extension/copperline-router.ts"
        )
        return f"{existing_flags} {extra_flags}".strip()
