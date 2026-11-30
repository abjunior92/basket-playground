import { type ActionFunctionArgs } from '@remix-run/node'
import { checkUserIsLoggedIn } from '~/utils/helpers'

export const loader = async () => {
	return null
}

export async function action({ request }: ActionFunctionArgs) {
	await checkUserIsLoggedIn(request)
	return null
}
