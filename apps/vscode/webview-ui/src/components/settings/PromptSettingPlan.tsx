import React from "react"
import { useExtensionState } from "@/context/ExtensionStateContext"
import { FileServiceClient } from "@/services/grpc-client"
import PromptFileSetting from "./PromptFileSetting"

const PlanModePromptSetting: React.FC = () => {
	const { customPlanSystemPromptTemplate } = useExtensionState()

	return (
		<PromptFileSetting
			emptyDescription="No custom Plan mode prompt file, using built-in defaults."
			filePath={customPlanSystemPromptTemplate}
			id="custom-plan-mode-prompt-file"
			label="Plan Mode System Prompt"
			onRevert={() => FileServiceClient.revertCustomPlanModePrompt({})}
			onSelectFile={() => FileServiceClient.selectPlanModePromptFile({})}
			promptName="custom Plan system prompt"
		/>
	)
}

export default React.memo(PlanModePromptSetting)
