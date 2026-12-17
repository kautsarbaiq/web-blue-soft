import { useMutation } from '@tanstack/react-query'
import { sendEnquiry } from '@/services/enquiryService'

/** Submit state shared by the help center, support and partner forms. */
export function useEnquiry() {
  const { mutate, isPending, isError, data } = useMutation({ mutationFn: sendEnquiry })
  return { submit: mutate, isSending: isPending, hasFailed: isError, outcome: data }
}
