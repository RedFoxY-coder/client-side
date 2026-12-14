'use client'
import { useUnit } from 'effector-react'
import { FC } from 'react'
import {
  useForm,
  SubmitHandler,
} from 'react-hook-form'
import {
  changeState,
  $formAction,
  $oldStack,
  clearState,
} from '@/stores/StackFormStore'
import { useCreateStack } from '@/hooks/stacksHooks/useCreateStack'
import { useUpdateStack } from '@/hooks/stacksHooks/useUpdateStack'
import { $level } from '@/stores/LevelStore'
import { $user } from '@/stores/userStore'
const CreateStackForm: FC = ({}) => {
  const [
    setIsOpen,
    action,
    stack,
    removeOldStack,
    user,
  ] = useUnit([
    changeState,
    $formAction,
    $oldStack,
    clearState,
    $user,
  ])
  const createStack = useCreateStack()
  const updateStack = useUpdateStack()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ name: string }>()
  const onSubmit: SubmitHandler<{
    name: string
  }> = (data) => {
    if (action === 'UPDATE' && stack) {
      updateStack.mutate({
        id: stack?.id,
        name: data.name,
      })
      removeOldStack()
    } else {
      createStack.mutate({
        name: data.name,
        userId: user?.userId,
      })
    }

    setIsOpen(false)
  }
  return (
    <form
      className="mt-4 ml-4"
      onSubmit={handleSubmit(onSubmit)}>
      <input
        type="text"
        placeholder="Новая колода"
        defaultValue={stack?.name}
        {...register('name', {
          required: true,
        })}
        className="ml-5 block rounded-md p-2 focus:outline-0"
      />
      {errors.name && (
        <span className="p-0 text-left text-sm text-red-500">
          Заполните поле
        </span>
      )}
      <div className="m-auto w-5/6 border-b border-gray-400"></div>
      <div className="flex items-center justify-end">
        <div className="my-4 mr-5 flex gap-3">
          <button
            onClick={() => {
              setIsOpen(false)
              removeOldStack()
            }}
            className={
              'rounded-md border border-gray-300 px-2 py-1 hover:bg-gray-100'
            }>
            Отмена
          </button>
          <input
            type="submit"
            value={
              action === 'CREATE' ?
                'Создать'
              : 'Сохранить'
            }
            className="block cursor-pointer rounded-md border bg-green-500/80 px-2 py-1 text-white hover:bg-green-600/80"
          />
        </div>
      </div>
    </form>
  )
}

export default CreateStackForm
