const BASE_URL = 'http://localhost:3000'

export const getUserByClerkId = async (clerkUserId: string) => {
  const contoller = new AbortController()
  const res = await fetch(`${BASE_URL}/users?clerkUserId=${clerkUserId}`, { signal : contoller.signal })
  const data = await res.json()

  // console.log('apiResData', data);
  
  return data   // [{ id: number, clerkUserId: string, email: string, role: string, permissions: string[] }]
}

export const createUser = async (data: {
  clerkUserId: string
  email: string
  fullName: string
}) => {
  // console.log('creating user...');
    const contoller = new AbortController()
  
  const res = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal : contoller.signal,
    body: JSON.stringify({
      ...data,
      permissions: [
        "STUDENT:READ",
        "DOCUMENT:CREATE",
        "MARKS:CREATE",
        "MARKS:UPDATE",
        "FEE:READ",
        "FEE:UPDATE"
      ]
    })
  })
  const resData = await res.json()
  return resData   // { id: number, clerkUserId: string, email: string, role: string, permissions: string[] }
}

export const updateUserRole = async (
  id: number,
  role: 'admin' | 'sub-admin' | 'user',
  permissions: string[]
) => {
  return fetch(`http://localhost:3001/users/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role, permissions })
  })
}

// updateUserRole(3, 'sub-admin', ['user:read', 'user:update'])

