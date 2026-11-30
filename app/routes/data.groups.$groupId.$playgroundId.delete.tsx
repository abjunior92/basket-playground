import { type ActionFunctionArgs } from '@remix-run/node'
import { redirect } from '@remix-run/react'
import invariant from 'tiny-invariant'
import { prisma } from '~/db.server'
import { checkUserIsLoggedIn } from '~/utils/helpers'


export const action = async ({ request, params }: ActionFunctionArgs) => {
	await checkUserIsLoggedIn(request)
	invariant(params.groupId, 'groupId is required')
	invariant(params.playgroundId, 'playgroundId is required')
	await prisma.group.delete({
		where: { id: params.groupId },
	})

	return redirect(`/playgrounds/${params.playgroundId}`)
}
