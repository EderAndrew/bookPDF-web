const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024 // 20 MB

interface FileValidationResult {
  valid: boolean
  error?: string
}

export function validatePdfFile(file: File): FileValidationResult {
  if (file.type !== 'application/pdf') {
    return { valid: false, error: 'Only PDF files are allowed.' }
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: 'File size must not exceed 20 MB.' }
  }
  return { valid: true }
}
