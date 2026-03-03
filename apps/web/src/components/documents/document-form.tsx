'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v3'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { useCreateDocument } from '@/hooks/use-documents'
import { useDocumentStore } from '@/store/document.store'
import { AppError } from '@/shared/errors/app-error'

const createDocumentSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  description: z.string().min(1, 'Description is required'),
})

type CreateDocumentFormData = z.infer<typeof createDocumentSchema>

export function DocumentForm() {
  const { mutateAsync, isPending } = useCreateDocument()
  const setIsCreateDialogOpen = useDocumentStore((s) => s.setIsCreateDialogOpen)

  const form = useForm<CreateDocumentFormData>({
    resolver: zodResolver(createDocumentSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  })

  async function onSubmit(data: CreateDocumentFormData) {
    try {
      await mutateAsync(data)
      form.reset()
      setIsCreateDialogOpen(false)
    } catch (err) {
      form.setError('root', { message: AppError.fromUnknown(err).message })
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Document title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Document description" rows={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {form.formState.errors.root && (
          <p className="text-sm text-red-500">{form.formState.errors.root.message}</p>
        )}

        <Button type="submit" disabled={isPending}>
          {isPending ? 'Creating...' : 'Create Document'}
        </Button>
      </form>
    </Form>
  )
}