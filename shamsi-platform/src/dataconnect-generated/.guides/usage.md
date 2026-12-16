# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateUser, useUpdateUser, useDeleteUser, useGetUser, useListUsers, useCreateSolarSystem, useUpdateSolarSystem, useDeleteSolarSystem, useGetSolarSystem, useListMySolarSystems } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateUser();

const { data, isPending, isSuccess, isError, error } = useUpdateUser(updateUserVars);

const { data, isPending, isSuccess, isError, error } = useDeleteUser();

const { data, isPending, isSuccess, isError, error } = useGetUser();

const { data, isPending, isSuccess, isError, error } = useListUsers();

const { data, isPending, isSuccess, isError, error } = useCreateSolarSystem(createSolarSystemVars);

const { data, isPending, isSuccess, isError, error } = useUpdateSolarSystem(updateSolarSystemVars);

const { data, isPending, isSuccess, isError, error } = useDeleteSolarSystem(deleteSolarSystemVars);

const { data, isPending, isSuccess, isError, error } = useGetSolarSystem(getSolarSystemVars);

const { data, isPending, isSuccess, isError, error } = useListMySolarSystems();

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUser, updateUser, deleteUser, getUser, listUsers, createSolarSystem, updateSolarSystem, deleteSolarSystem, getSolarSystem, listMySolarSystems } from '@dataconnect/generated';


// Operation CreateUser: 
const { data } = await CreateUser(dataConnect);

// Operation UpdateUser:  For variables, look at type UpdateUserVars in ../index.d.ts
const { data } = await UpdateUser(dataConnect, updateUserVars);

// Operation DeleteUser: 
const { data } = await DeleteUser(dataConnect);

// Operation GetUser: 
const { data } = await GetUser(dataConnect);

// Operation ListUsers: 
const { data } = await ListUsers(dataConnect);

// Operation CreateSolarSystem:  For variables, look at type CreateSolarSystemVars in ../index.d.ts
const { data } = await CreateSolarSystem(dataConnect, createSolarSystemVars);

// Operation UpdateSolarSystem:  For variables, look at type UpdateSolarSystemVars in ../index.d.ts
const { data } = await UpdateSolarSystem(dataConnect, updateSolarSystemVars);

// Operation DeleteSolarSystem:  For variables, look at type DeleteSolarSystemVars in ../index.d.ts
const { data } = await DeleteSolarSystem(dataConnect, deleteSolarSystemVars);

// Operation GetSolarSystem:  For variables, look at type GetSolarSystemVars in ../index.d.ts
const { data } = await GetSolarSystem(dataConnect, getSolarSystemVars);

// Operation ListMySolarSystems: 
const { data } = await ListMySolarSystems(dataConnect);


```