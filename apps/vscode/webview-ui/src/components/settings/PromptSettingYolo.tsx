import React from "react"
import { useExtensionState } from "@/context/ExtensionStateContext"
import { FileServiceClient } from "@/services/grpc-client"
import PromptFileSetting from "./PromptFileSetting"

const YoloModePromptSetting: React.FC = () => {
	const { customYoloSystemPromptTemplate } = useExtensionState()

	return (
		<PromptFileSetting
			id="custom-yolo-mode-prompt-file"
			label="YOLO Mode System Prompt"
			filePath={customYoloSystemPromptTemplate}
			promptName="custom YOLO system prompt"
			emptyDescription="No custom YOLO mode prompt file, using built-in defaults."
			onSelectFile={() => FileServiceClient.selectYoloModePromptFile({})}
			onRevert={() => FileServiceClient.revertCustomYoloModePrompt({})}
		/>
	)
}

export default React.memo(YoloModePromptSetting)
