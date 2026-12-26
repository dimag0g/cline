import React from "react"
import { Button } from "@/components/ui/button"
import { FileServiceClient } from "@/services/grpc-client"

interface PromptFileSettingProps {
	id: string
	label: string
	filePath?: string
	promptName: string
	emptyDescription: string
	onSelectFile: () => Promise<unknown>
	onRevert: () => Promise<unknown>
	helperText?: React.ReactNode
}

const PromptFileSetting: React.FC<PromptFileSettingProps> = ({
	id,
	label,
	filePath,
	promptName,
	emptyDescription,
	onSelectFile,
	onRevert,
	helperText,
}) => {
	const handleSelectFile = async () => {
		try {
			await onSelectFile()
		} catch (error) {
			console.error(`Failed to select ${promptName} file:`, error)
		}
	}

	const handleEdit = async () => {
		if (!filePath) return
		try {
			await FileServiceClient.openFile({ value: filePath })
		} catch (error) {
			console.error(`Failed to open ${promptName} file:`, error)
		}
	}

	const handleRevert = async () => {
		try {
			await onRevert()
		} catch (error) {
			console.error(`Failed to revert ${promptName} file:`, error)
		}
	}

	return (
		<div className="mb-[15px]">
			<label className="block mb-1 text-base font-medium" htmlFor={id}>
				{label}
			</label>
			{filePath?.trim() ? (
				<div className="space-y-2">
					<p className="text-sm text-vscode-descriptionforeground break-all font-mono bg-vscode-input-background border border-vscode-input-border rounded-xs p-2">
						{filePath}
					</p>
					<div className="flex items-center gap-2">
						<Button variant="secondary" size="sm" onClick={handleEdit}>
							Edit
						</Button>
						<Button variant="ghost" size="sm" onClick={handleRevert}>
							Revert to default
						</Button>
					</div>
				</div>
			) : (
				<div className="space-y-2">
					<p className="text-sm text-vscode-descriptionforeground">
						{emptyDescription}
					</p>
					<Button variant="secondary" size="sm" onClick={handleSelectFile}>
						Select File...
					</Button>
				</div>
			)}
			{helperText && (
				<p className="text-sm text-description mt-2">{helperText}</p>
			)}
		</div>
	)
}

export default React.memo(PromptFileSetting)
