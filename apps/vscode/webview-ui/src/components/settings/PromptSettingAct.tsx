import React from "react"
import { useExtensionState } from "@/context/ExtensionStateContext"
import { FileServiceClient } from "@/services/grpc-client"
import PromptFileSetting from "./PromptFileSetting"

const VARIABLES: Array<[string, string]> = [
	["{{PLATFORM_NAME}}", "OS platform e.g. win32, darwin, etc."],
	["{{CURRENT_DATE}}", "current date"],
	["{{IDE_NAME}}", "host IDE name"],
	["{{CWD}}", "working directory"],
	["{{CLINE_RULES}}", "user-defined rules from .clinerules/, AGENTS.md, etc."],
	["{{CLINE_METADATA}}", "workspace metadata: git remotes, branch, commit hash"],
]

const ActModePromptSetting: React.FC = () => {
	const { customActSystemPromptTemplate } = useExtensionState()

	return (
		<PromptFileSetting
			id="custom-system-prompt-file"
			label="Act Mode System Prompt"
			filePath={customActSystemPromptTemplate}
			promptName="custom Act system prompt"
			emptyDescription="No custom Act mode prompt file, using built-in defaults."
			onSelectFile={() => FileServiceClient.selectActModePromptFile({})}
			onRevert={() => FileServiceClient.revertCustomActModePrompt({})}
			helperText={
				<>
					Supports variables:{" "}
					{VARIABLES.map(([name, description], index) => (
						<React.Fragment key={name}>
							{index > 0 && ", "}
							<code className="text-xs">{name}</code> ({description})
						</React.Fragment>
					))}
					. Unknown variables are left untouched. Changes apply when the next session starts.
				</>
			}
		/>
	)
}

export default React.memo(ActModePromptSetting)
