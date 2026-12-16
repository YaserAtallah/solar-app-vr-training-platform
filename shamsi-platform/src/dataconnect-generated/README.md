# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetUser*](#getuser)
  - [*ListUsers*](#listusers)
  - [*GetSolarSystem*](#getsolarsystem)
  - [*ListMySolarSystems*](#listmysolarsystems)
  - [*GetEnergyLog*](#getenergylog)
  - [*ListEnergyLogs*](#listenergylogs)
  - [*GetMaintenanceRequest*](#getmaintenancerequest)
  - [*ListMaintenanceRequests*](#listmaintenancerequests)
  - [*GetAlert*](#getalert)
  - [*ListAlerts*](#listalerts)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateUser*](#updateuser)
  - [*DeleteUser*](#deleteuser)
  - [*CreateSolarSystem*](#createsolarsystem)
  - [*UpdateSolarSystem*](#updatesolarsystem)
  - [*DeleteSolarSystem*](#deletesolarsystem)
  - [*CreateEnergyLog*](#createenergylog)
  - [*UpdateEnergyLog*](#updateenergylog)
  - [*DeleteEnergyLog*](#deleteenergylog)
  - [*CreateMaintenanceRequest*](#createmaintenancerequest)
  - [*UpdateMaintenanceRequest*](#updatemaintenancerequest)
  - [*DeleteMaintenanceRequest*](#deletemaintenancerequest)
  - [*CreateAlert*](#createalert)
  - [*MarkAlertAsRead*](#markalertasread)
  - [*DeleteAlert*](#deletealert)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetUser
You can execute the `GetUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface GetUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
}
export const getUserRef: GetUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface GetUserRef {
  ...
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
}
export const getUserRef: GetUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserRef:
```typescript
const name = getUserRef.operationName;
console.log(name);
```

### Variables
The `GetUser` query has no variables.
### Return Type
Recall that executing the `GetUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserData {
  user?: {
    name: string;
    email: string;
    role: string;
    location?: string | null;
  };
}
```
### Using `GetUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUser } from '@dataconnect/generated';


// Call the `getUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserRef } from '@dataconnect/generated';


// Call the `getUserRef()` function to get a reference to the query.
const ref = getUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## ListUsers
You can execute the `ListUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUsersRef:
```typescript
const name = listUsersRef.operationName;
console.log(name);
```

### Variables
The `ListUsers` query has no variables.
### Return Type
Recall that executing the `ListUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUsersData {
  users: ({
    name: string;
    email: string;
    role: string;
  })[];
}
```
### Using `ListUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUsers } from '@dataconnect/generated';


// Call the `listUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUsersRef } from '@dataconnect/generated';


// Call the `listUsersRef()` function to get a reference to the query.
const ref = listUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetSolarSystem
You can execute the `GetSolarSystem` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getSolarSystem(vars: GetSolarSystemVariables, options?: ExecuteQueryOptions): QueryPromise<GetSolarSystemData, GetSolarSystemVariables>;

interface GetSolarSystemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSolarSystemVariables): QueryRef<GetSolarSystemData, GetSolarSystemVariables>;
}
export const getSolarSystemRef: GetSolarSystemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getSolarSystem(dc: DataConnect, vars: GetSolarSystemVariables, options?: ExecuteQueryOptions): QueryPromise<GetSolarSystemData, GetSolarSystemVariables>;

interface GetSolarSystemRef {
  ...
  (dc: DataConnect, vars: GetSolarSystemVariables): QueryRef<GetSolarSystemData, GetSolarSystemVariables>;
}
export const getSolarSystemRef: GetSolarSystemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getSolarSystemRef:
```typescript
const name = getSolarSystemRef.operationName;
console.log(name);
```

### Variables
The `GetSolarSystem` query requires an argument of type `GetSolarSystemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetSolarSystemVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetSolarSystem` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetSolarSystemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetSolarSystemData {
  solarSystem?: {
    capacityKW: number;
    status?: string | null;
    installationDate: DateString;
  };
}
```
### Using `GetSolarSystem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getSolarSystem, GetSolarSystemVariables } from '@dataconnect/generated';

// The `GetSolarSystem` query requires an argument of type `GetSolarSystemVariables`:
const getSolarSystemVars: GetSolarSystemVariables = {
  id: ..., 
};

// Call the `getSolarSystem()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getSolarSystem(getSolarSystemVars);
// Variables can be defined inline as well.
const { data } = await getSolarSystem({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getSolarSystem(dataConnect, getSolarSystemVars);

console.log(data.solarSystem);

// Or, you can use the `Promise` API.
getSolarSystem(getSolarSystemVars).then((response) => {
  const data = response.data;
  console.log(data.solarSystem);
});
```

### Using `GetSolarSystem`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getSolarSystemRef, GetSolarSystemVariables } from '@dataconnect/generated';

// The `GetSolarSystem` query requires an argument of type `GetSolarSystemVariables`:
const getSolarSystemVars: GetSolarSystemVariables = {
  id: ..., 
};

// Call the `getSolarSystemRef()` function to get a reference to the query.
const ref = getSolarSystemRef(getSolarSystemVars);
// Variables can be defined inline as well.
const ref = getSolarSystemRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getSolarSystemRef(dataConnect, getSolarSystemVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.solarSystem);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.solarSystem);
});
```

## ListMySolarSystems
You can execute the `ListMySolarSystems` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMySolarSystems(options?: ExecuteQueryOptions): QueryPromise<ListMySolarSystemsData, undefined>;

interface ListMySolarSystemsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMySolarSystemsData, undefined>;
}
export const listMySolarSystemsRef: ListMySolarSystemsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMySolarSystems(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMySolarSystemsData, undefined>;

interface ListMySolarSystemsRef {
  ...
  (dc: DataConnect): QueryRef<ListMySolarSystemsData, undefined>;
}
export const listMySolarSystemsRef: ListMySolarSystemsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMySolarSystemsRef:
```typescript
const name = listMySolarSystemsRef.operationName;
console.log(name);
```

### Variables
The `ListMySolarSystems` query has no variables.
### Return Type
Recall that executing the `ListMySolarSystems` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMySolarSystemsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMySolarSystemsData {
  solarSystems: ({
    id: UUIDString;
    capacityKW: number;
    status?: string | null;
  } & SolarSystem_Key)[];
}
```
### Using `ListMySolarSystems`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMySolarSystems } from '@dataconnect/generated';


// Call the `listMySolarSystems()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMySolarSystems();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMySolarSystems(dataConnect);

console.log(data.solarSystems);

// Or, you can use the `Promise` API.
listMySolarSystems().then((response) => {
  const data = response.data;
  console.log(data.solarSystems);
});
```

### Using `ListMySolarSystems`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMySolarSystemsRef } from '@dataconnect/generated';


// Call the `listMySolarSystemsRef()` function to get a reference to the query.
const ref = listMySolarSystemsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMySolarSystemsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.solarSystems);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.solarSystems);
});
```

## GetEnergyLog
You can execute the `GetEnergyLog` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getEnergyLog(vars: GetEnergyLogVariables, options?: ExecuteQueryOptions): QueryPromise<GetEnergyLogData, GetEnergyLogVariables>;

interface GetEnergyLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEnergyLogVariables): QueryRef<GetEnergyLogData, GetEnergyLogVariables>;
}
export const getEnergyLogRef: GetEnergyLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getEnergyLog(dc: DataConnect, vars: GetEnergyLogVariables, options?: ExecuteQueryOptions): QueryPromise<GetEnergyLogData, GetEnergyLogVariables>;

interface GetEnergyLogRef {
  ...
  (dc: DataConnect, vars: GetEnergyLogVariables): QueryRef<GetEnergyLogData, GetEnergyLogVariables>;
}
export const getEnergyLogRef: GetEnergyLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getEnergyLogRef:
```typescript
const name = getEnergyLogRef.operationName;
console.log(name);
```

### Variables
The `GetEnergyLog` query requires an argument of type `GetEnergyLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetEnergyLogVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetEnergyLog` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetEnergyLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetEnergyLogData {
  energyLog?: {
    date: DateString;
    energyProducedKWh: number;
    energyConsumedKWh?: number | null;
  };
}
```
### Using `GetEnergyLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getEnergyLog, GetEnergyLogVariables } from '@dataconnect/generated';

// The `GetEnergyLog` query requires an argument of type `GetEnergyLogVariables`:
const getEnergyLogVars: GetEnergyLogVariables = {
  id: ..., 
};

// Call the `getEnergyLog()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getEnergyLog(getEnergyLogVars);
// Variables can be defined inline as well.
const { data } = await getEnergyLog({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getEnergyLog(dataConnect, getEnergyLogVars);

console.log(data.energyLog);

// Or, you can use the `Promise` API.
getEnergyLog(getEnergyLogVars).then((response) => {
  const data = response.data;
  console.log(data.energyLog);
});
```

### Using `GetEnergyLog`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getEnergyLogRef, GetEnergyLogVariables } from '@dataconnect/generated';

// The `GetEnergyLog` query requires an argument of type `GetEnergyLogVariables`:
const getEnergyLogVars: GetEnergyLogVariables = {
  id: ..., 
};

// Call the `getEnergyLogRef()` function to get a reference to the query.
const ref = getEnergyLogRef(getEnergyLogVars);
// Variables can be defined inline as well.
const ref = getEnergyLogRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getEnergyLogRef(dataConnect, getEnergyLogVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.energyLog);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.energyLog);
});
```

## ListEnergyLogs
You can execute the `ListEnergyLogs` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listEnergyLogs(vars: ListEnergyLogsVariables, options?: ExecuteQueryOptions): QueryPromise<ListEnergyLogsData, ListEnergyLogsVariables>;

interface ListEnergyLogsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListEnergyLogsVariables): QueryRef<ListEnergyLogsData, ListEnergyLogsVariables>;
}
export const listEnergyLogsRef: ListEnergyLogsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listEnergyLogs(dc: DataConnect, vars: ListEnergyLogsVariables, options?: ExecuteQueryOptions): QueryPromise<ListEnergyLogsData, ListEnergyLogsVariables>;

interface ListEnergyLogsRef {
  ...
  (dc: DataConnect, vars: ListEnergyLogsVariables): QueryRef<ListEnergyLogsData, ListEnergyLogsVariables>;
}
export const listEnergyLogsRef: ListEnergyLogsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listEnergyLogsRef:
```typescript
const name = listEnergyLogsRef.operationName;
console.log(name);
```

### Variables
The `ListEnergyLogs` query requires an argument of type `ListEnergyLogsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListEnergyLogsVariables {
  systemId: UUIDString;
}
```
### Return Type
Recall that executing the `ListEnergyLogs` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListEnergyLogsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListEnergyLogsData {
  energyLogs: ({
    date: DateString;
    energyProducedKWh: number;
  })[];
}
```
### Using `ListEnergyLogs`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listEnergyLogs, ListEnergyLogsVariables } from '@dataconnect/generated';

// The `ListEnergyLogs` query requires an argument of type `ListEnergyLogsVariables`:
const listEnergyLogsVars: ListEnergyLogsVariables = {
  systemId: ..., 
};

// Call the `listEnergyLogs()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listEnergyLogs(listEnergyLogsVars);
// Variables can be defined inline as well.
const { data } = await listEnergyLogs({ systemId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listEnergyLogs(dataConnect, listEnergyLogsVars);

console.log(data.energyLogs);

// Or, you can use the `Promise` API.
listEnergyLogs(listEnergyLogsVars).then((response) => {
  const data = response.data;
  console.log(data.energyLogs);
});
```

### Using `ListEnergyLogs`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listEnergyLogsRef, ListEnergyLogsVariables } from '@dataconnect/generated';

// The `ListEnergyLogs` query requires an argument of type `ListEnergyLogsVariables`:
const listEnergyLogsVars: ListEnergyLogsVariables = {
  systemId: ..., 
};

// Call the `listEnergyLogsRef()` function to get a reference to the query.
const ref = listEnergyLogsRef(listEnergyLogsVars);
// Variables can be defined inline as well.
const ref = listEnergyLogsRef({ systemId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listEnergyLogsRef(dataConnect, listEnergyLogsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.energyLogs);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.energyLogs);
});
```

## GetMaintenanceRequest
You can execute the `GetMaintenanceRequest` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMaintenanceRequest(vars: GetMaintenanceRequestVariables, options?: ExecuteQueryOptions): QueryPromise<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;

interface GetMaintenanceRequestRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMaintenanceRequestVariables): QueryRef<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;
}
export const getMaintenanceRequestRef: GetMaintenanceRequestRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMaintenanceRequest(dc: DataConnect, vars: GetMaintenanceRequestVariables, options?: ExecuteQueryOptions): QueryPromise<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;

interface GetMaintenanceRequestRef {
  ...
  (dc: DataConnect, vars: GetMaintenanceRequestVariables): QueryRef<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;
}
export const getMaintenanceRequestRef: GetMaintenanceRequestRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMaintenanceRequestRef:
```typescript
const name = getMaintenanceRequestRef.operationName;
console.log(name);
```

### Variables
The `GetMaintenanceRequest` query requires an argument of type `GetMaintenanceRequestVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMaintenanceRequestVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetMaintenanceRequest` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMaintenanceRequestData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMaintenanceRequestData {
  maintenanceRequest?: {
    status: string;
    issueDescription?: string | null;
    requestDate: TimestampString;
  };
}
```
### Using `GetMaintenanceRequest`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMaintenanceRequest, GetMaintenanceRequestVariables } from '@dataconnect/generated';

// The `GetMaintenanceRequest` query requires an argument of type `GetMaintenanceRequestVariables`:
const getMaintenanceRequestVars: GetMaintenanceRequestVariables = {
  id: ..., 
};

// Call the `getMaintenanceRequest()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMaintenanceRequest(getMaintenanceRequestVars);
// Variables can be defined inline as well.
const { data } = await getMaintenanceRequest({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMaintenanceRequest(dataConnect, getMaintenanceRequestVars);

console.log(data.maintenanceRequest);

// Or, you can use the `Promise` API.
getMaintenanceRequest(getMaintenanceRequestVars).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequest);
});
```

### Using `GetMaintenanceRequest`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMaintenanceRequestRef, GetMaintenanceRequestVariables } from '@dataconnect/generated';

// The `GetMaintenanceRequest` query requires an argument of type `GetMaintenanceRequestVariables`:
const getMaintenanceRequestVars: GetMaintenanceRequestVariables = {
  id: ..., 
};

// Call the `getMaintenanceRequestRef()` function to get a reference to the query.
const ref = getMaintenanceRequestRef(getMaintenanceRequestVars);
// Variables can be defined inline as well.
const ref = getMaintenanceRequestRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMaintenanceRequestRef(dataConnect, getMaintenanceRequestVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.maintenanceRequest);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequest);
});
```

## ListMaintenanceRequests
You can execute the `ListMaintenanceRequests` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMaintenanceRequests(vars: ListMaintenanceRequestsVariables, options?: ExecuteQueryOptions): QueryPromise<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;

interface ListMaintenanceRequestsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMaintenanceRequestsVariables): QueryRef<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;
}
export const listMaintenanceRequestsRef: ListMaintenanceRequestsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMaintenanceRequests(dc: DataConnect, vars: ListMaintenanceRequestsVariables, options?: ExecuteQueryOptions): QueryPromise<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;

interface ListMaintenanceRequestsRef {
  ...
  (dc: DataConnect, vars: ListMaintenanceRequestsVariables): QueryRef<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;
}
export const listMaintenanceRequestsRef: ListMaintenanceRequestsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMaintenanceRequestsRef:
```typescript
const name = listMaintenanceRequestsRef.operationName;
console.log(name);
```

### Variables
The `ListMaintenanceRequests` query requires an argument of type `ListMaintenanceRequestsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListMaintenanceRequestsVariables {
  systemId: UUIDString;
}
```
### Return Type
Recall that executing the `ListMaintenanceRequests` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMaintenanceRequestsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMaintenanceRequestsData {
  maintenanceRequests: ({
    id: UUIDString;
    status: string;
    requestDate: TimestampString;
  } & MaintenanceRequest_Key)[];
}
```
### Using `ListMaintenanceRequests`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMaintenanceRequests, ListMaintenanceRequestsVariables } from '@dataconnect/generated';

// The `ListMaintenanceRequests` query requires an argument of type `ListMaintenanceRequestsVariables`:
const listMaintenanceRequestsVars: ListMaintenanceRequestsVariables = {
  systemId: ..., 
};

// Call the `listMaintenanceRequests()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMaintenanceRequests(listMaintenanceRequestsVars);
// Variables can be defined inline as well.
const { data } = await listMaintenanceRequests({ systemId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMaintenanceRequests(dataConnect, listMaintenanceRequestsVars);

console.log(data.maintenanceRequests);

// Or, you can use the `Promise` API.
listMaintenanceRequests(listMaintenanceRequestsVars).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequests);
});
```

### Using `ListMaintenanceRequests`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMaintenanceRequestsRef, ListMaintenanceRequestsVariables } from '@dataconnect/generated';

// The `ListMaintenanceRequests` query requires an argument of type `ListMaintenanceRequestsVariables`:
const listMaintenanceRequestsVars: ListMaintenanceRequestsVariables = {
  systemId: ..., 
};

// Call the `listMaintenanceRequestsRef()` function to get a reference to the query.
const ref = listMaintenanceRequestsRef(listMaintenanceRequestsVars);
// Variables can be defined inline as well.
const ref = listMaintenanceRequestsRef({ systemId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMaintenanceRequestsRef(dataConnect, listMaintenanceRequestsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.maintenanceRequests);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequests);
});
```

## GetAlert
You can execute the `GetAlert` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getAlert(vars: GetAlertVariables, options?: ExecuteQueryOptions): QueryPromise<GetAlertData, GetAlertVariables>;

interface GetAlertRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAlertVariables): QueryRef<GetAlertData, GetAlertVariables>;
}
export const getAlertRef: GetAlertRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAlert(dc: DataConnect, vars: GetAlertVariables, options?: ExecuteQueryOptions): QueryPromise<GetAlertData, GetAlertVariables>;

interface GetAlertRef {
  ...
  (dc: DataConnect, vars: GetAlertVariables): QueryRef<GetAlertData, GetAlertVariables>;
}
export const getAlertRef: GetAlertRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAlertRef:
```typescript
const name = getAlertRef.operationName;
console.log(name);
```

### Variables
The `GetAlert` query requires an argument of type `GetAlertVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAlertVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetAlert` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAlertData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAlertData {
  alert?: {
    alertType: string;
    severityLevel?: string | null;
    isRead?: boolean | null;
  };
}
```
### Using `GetAlert`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAlert, GetAlertVariables } from '@dataconnect/generated';

// The `GetAlert` query requires an argument of type `GetAlertVariables`:
const getAlertVars: GetAlertVariables = {
  id: ..., 
};

// Call the `getAlert()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAlert(getAlertVars);
// Variables can be defined inline as well.
const { data } = await getAlert({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAlert(dataConnect, getAlertVars);

console.log(data.alert);

// Or, you can use the `Promise` API.
getAlert(getAlertVars).then((response) => {
  const data = response.data;
  console.log(data.alert);
});
```

### Using `GetAlert`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAlertRef, GetAlertVariables } from '@dataconnect/generated';

// The `GetAlert` query requires an argument of type `GetAlertVariables`:
const getAlertVars: GetAlertVariables = {
  id: ..., 
};

// Call the `getAlertRef()` function to get a reference to the query.
const ref = getAlertRef(getAlertVars);
// Variables can be defined inline as well.
const ref = getAlertRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAlertRef(dataConnect, getAlertVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.alert);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.alert);
});
```

## ListAlerts
You can execute the `ListAlerts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAlerts(vars: ListAlertsVariables, options?: ExecuteQueryOptions): QueryPromise<ListAlertsData, ListAlertsVariables>;

interface ListAlertsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListAlertsVariables): QueryRef<ListAlertsData, ListAlertsVariables>;
}
export const listAlertsRef: ListAlertsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAlerts(dc: DataConnect, vars: ListAlertsVariables, options?: ExecuteQueryOptions): QueryPromise<ListAlertsData, ListAlertsVariables>;

interface ListAlertsRef {
  ...
  (dc: DataConnect, vars: ListAlertsVariables): QueryRef<ListAlertsData, ListAlertsVariables>;
}
export const listAlertsRef: ListAlertsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAlertsRef:
```typescript
const name = listAlertsRef.operationName;
console.log(name);
```

### Variables
The `ListAlerts` query requires an argument of type `ListAlertsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListAlertsVariables {
  systemId: UUIDString;
}
```
### Return Type
Recall that executing the `ListAlerts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAlertsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAlertsData {
  alerts: ({
    id: UUIDString;
    alertType: string;
    severityLevel?: string | null;
    isRead?: boolean | null;
  } & Alert_Key)[];
}
```
### Using `ListAlerts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAlerts, ListAlertsVariables } from '@dataconnect/generated';

// The `ListAlerts` query requires an argument of type `ListAlertsVariables`:
const listAlertsVars: ListAlertsVariables = {
  systemId: ..., 
};

// Call the `listAlerts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAlerts(listAlertsVars);
// Variables can be defined inline as well.
const { data } = await listAlerts({ systemId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAlerts(dataConnect, listAlertsVars);

console.log(data.alerts);

// Or, you can use the `Promise` API.
listAlerts(listAlertsVars).then((response) => {
  const data = response.data;
  console.log(data.alerts);
});
```

### Using `ListAlerts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAlertsRef, ListAlertsVariables } from '@dataconnect/generated';

// The `ListAlerts` query requires an argument of type `ListAlertsVariables`:
const listAlertsVars: ListAlertsVariables = {
  systemId: ..., 
};

// Call the `listAlertsRef()` function to get a reference to the query.
const ref = listAlertsRef(listAlertsVars);
// Variables can be defined inline as well.
const ref = listAlertsRef({ systemId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAlertsRef(dataConnect, listAlertsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.alerts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.alerts);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation has no variables.
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser } from '@dataconnect/generated';


// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser().then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef } from '@dataconnect/generated';


// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  name: string;
  location?: string | null;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  name: ..., 
  location: ..., // optional
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ name: ..., location: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  name: ..., 
  location: ..., // optional
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ name: ..., location: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## DeleteUser
You can execute the `DeleteUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteUser(): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteUserRef:
```typescript
const name = deleteUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteUser` mutation has no variables.
### Return Type
Recall that executing the `DeleteUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteUserData {
  user_delete?: User_Key | null;
}
```
### Using `DeleteUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteUser } from '@dataconnect/generated';


// Call the `deleteUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteUser(dataConnect);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
deleteUser().then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

### Using `DeleteUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteUserRef } from '@dataconnect/generated';


// Call the `deleteUserRef()` function to get a reference to the mutation.
const ref = deleteUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

## CreateSolarSystem
You can execute the `CreateSolarSystem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createSolarSystem(vars: CreateSolarSystemVariables): MutationPromise<CreateSolarSystemData, CreateSolarSystemVariables>;

interface CreateSolarSystemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSolarSystemVariables): MutationRef<CreateSolarSystemData, CreateSolarSystemVariables>;
}
export const createSolarSystemRef: CreateSolarSystemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createSolarSystem(dc: DataConnect, vars: CreateSolarSystemVariables): MutationPromise<CreateSolarSystemData, CreateSolarSystemVariables>;

interface CreateSolarSystemRef {
  ...
  (dc: DataConnect, vars: CreateSolarSystemVariables): MutationRef<CreateSolarSystemData, CreateSolarSystemVariables>;
}
export const createSolarSystemRef: CreateSolarSystemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createSolarSystemRef:
```typescript
const name = createSolarSystemRef.operationName;
console.log(name);
```

### Variables
The `CreateSolarSystem` mutation requires an argument of type `CreateSolarSystemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateSolarSystemVariables {
  installationDate: DateString;
  capacityKW: number;
}
```
### Return Type
Recall that executing the `CreateSolarSystem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateSolarSystemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateSolarSystemData {
  solarSystem_insert: SolarSystem_Key;
}
```
### Using `CreateSolarSystem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createSolarSystem, CreateSolarSystemVariables } from '@dataconnect/generated';

// The `CreateSolarSystem` mutation requires an argument of type `CreateSolarSystemVariables`:
const createSolarSystemVars: CreateSolarSystemVariables = {
  installationDate: ..., 
  capacityKW: ..., 
};

// Call the `createSolarSystem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createSolarSystem(createSolarSystemVars);
// Variables can be defined inline as well.
const { data } = await createSolarSystem({ installationDate: ..., capacityKW: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createSolarSystem(dataConnect, createSolarSystemVars);

console.log(data.solarSystem_insert);

// Or, you can use the `Promise` API.
createSolarSystem(createSolarSystemVars).then((response) => {
  const data = response.data;
  console.log(data.solarSystem_insert);
});
```

### Using `CreateSolarSystem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createSolarSystemRef, CreateSolarSystemVariables } from '@dataconnect/generated';

// The `CreateSolarSystem` mutation requires an argument of type `CreateSolarSystemVariables`:
const createSolarSystemVars: CreateSolarSystemVariables = {
  installationDate: ..., 
  capacityKW: ..., 
};

// Call the `createSolarSystemRef()` function to get a reference to the mutation.
const ref = createSolarSystemRef(createSolarSystemVars);
// Variables can be defined inline as well.
const ref = createSolarSystemRef({ installationDate: ..., capacityKW: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createSolarSystemRef(dataConnect, createSolarSystemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.solarSystem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.solarSystem_insert);
});
```

## UpdateSolarSystem
You can execute the `UpdateSolarSystem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateSolarSystem(vars: UpdateSolarSystemVariables): MutationPromise<UpdateSolarSystemData, UpdateSolarSystemVariables>;

interface UpdateSolarSystemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSolarSystemVariables): MutationRef<UpdateSolarSystemData, UpdateSolarSystemVariables>;
}
export const updateSolarSystemRef: UpdateSolarSystemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateSolarSystem(dc: DataConnect, vars: UpdateSolarSystemVariables): MutationPromise<UpdateSolarSystemData, UpdateSolarSystemVariables>;

interface UpdateSolarSystemRef {
  ...
  (dc: DataConnect, vars: UpdateSolarSystemVariables): MutationRef<UpdateSolarSystemData, UpdateSolarSystemVariables>;
}
export const updateSolarSystemRef: UpdateSolarSystemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateSolarSystemRef:
```typescript
const name = updateSolarSystemRef.operationName;
console.log(name);
```

### Variables
The `UpdateSolarSystem` mutation requires an argument of type `UpdateSolarSystemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateSolarSystemVariables {
  id: UUIDString;
  status?: string | null;
}
```
### Return Type
Recall that executing the `UpdateSolarSystem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateSolarSystemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateSolarSystemData {
  solarSystem_update?: SolarSystem_Key | null;
}
```
### Using `UpdateSolarSystem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateSolarSystem, UpdateSolarSystemVariables } from '@dataconnect/generated';

// The `UpdateSolarSystem` mutation requires an argument of type `UpdateSolarSystemVariables`:
const updateSolarSystemVars: UpdateSolarSystemVariables = {
  id: ..., 
  status: ..., // optional
};

// Call the `updateSolarSystem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateSolarSystem(updateSolarSystemVars);
// Variables can be defined inline as well.
const { data } = await updateSolarSystem({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateSolarSystem(dataConnect, updateSolarSystemVars);

console.log(data.solarSystem_update);

// Or, you can use the `Promise` API.
updateSolarSystem(updateSolarSystemVars).then((response) => {
  const data = response.data;
  console.log(data.solarSystem_update);
});
```

### Using `UpdateSolarSystem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateSolarSystemRef, UpdateSolarSystemVariables } from '@dataconnect/generated';

// The `UpdateSolarSystem` mutation requires an argument of type `UpdateSolarSystemVariables`:
const updateSolarSystemVars: UpdateSolarSystemVariables = {
  id: ..., 
  status: ..., // optional
};

// Call the `updateSolarSystemRef()` function to get a reference to the mutation.
const ref = updateSolarSystemRef(updateSolarSystemVars);
// Variables can be defined inline as well.
const ref = updateSolarSystemRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateSolarSystemRef(dataConnect, updateSolarSystemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.solarSystem_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.solarSystem_update);
});
```

## DeleteSolarSystem
You can execute the `DeleteSolarSystem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteSolarSystem(vars: DeleteSolarSystemVariables): MutationPromise<DeleteSolarSystemData, DeleteSolarSystemVariables>;

interface DeleteSolarSystemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteSolarSystemVariables): MutationRef<DeleteSolarSystemData, DeleteSolarSystemVariables>;
}
export const deleteSolarSystemRef: DeleteSolarSystemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteSolarSystem(dc: DataConnect, vars: DeleteSolarSystemVariables): MutationPromise<DeleteSolarSystemData, DeleteSolarSystemVariables>;

interface DeleteSolarSystemRef {
  ...
  (dc: DataConnect, vars: DeleteSolarSystemVariables): MutationRef<DeleteSolarSystemData, DeleteSolarSystemVariables>;
}
export const deleteSolarSystemRef: DeleteSolarSystemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteSolarSystemRef:
```typescript
const name = deleteSolarSystemRef.operationName;
console.log(name);
```

### Variables
The `DeleteSolarSystem` mutation requires an argument of type `DeleteSolarSystemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteSolarSystemVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteSolarSystem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteSolarSystemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteSolarSystemData {
  solarSystem_delete?: SolarSystem_Key | null;
}
```
### Using `DeleteSolarSystem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteSolarSystem, DeleteSolarSystemVariables } from '@dataconnect/generated';

// The `DeleteSolarSystem` mutation requires an argument of type `DeleteSolarSystemVariables`:
const deleteSolarSystemVars: DeleteSolarSystemVariables = {
  id: ..., 
};

// Call the `deleteSolarSystem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteSolarSystem(deleteSolarSystemVars);
// Variables can be defined inline as well.
const { data } = await deleteSolarSystem({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteSolarSystem(dataConnect, deleteSolarSystemVars);

console.log(data.solarSystem_delete);

// Or, you can use the `Promise` API.
deleteSolarSystem(deleteSolarSystemVars).then((response) => {
  const data = response.data;
  console.log(data.solarSystem_delete);
});
```

### Using `DeleteSolarSystem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteSolarSystemRef, DeleteSolarSystemVariables } from '@dataconnect/generated';

// The `DeleteSolarSystem` mutation requires an argument of type `DeleteSolarSystemVariables`:
const deleteSolarSystemVars: DeleteSolarSystemVariables = {
  id: ..., 
};

// Call the `deleteSolarSystemRef()` function to get a reference to the mutation.
const ref = deleteSolarSystemRef(deleteSolarSystemVars);
// Variables can be defined inline as well.
const ref = deleteSolarSystemRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteSolarSystemRef(dataConnect, deleteSolarSystemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.solarSystem_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.solarSystem_delete);
});
```

## CreateEnergyLog
You can execute the `CreateEnergyLog` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createEnergyLog(vars: CreateEnergyLogVariables): MutationPromise<CreateEnergyLogData, CreateEnergyLogVariables>;

interface CreateEnergyLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEnergyLogVariables): MutationRef<CreateEnergyLogData, CreateEnergyLogVariables>;
}
export const createEnergyLogRef: CreateEnergyLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createEnergyLog(dc: DataConnect, vars: CreateEnergyLogVariables): MutationPromise<CreateEnergyLogData, CreateEnergyLogVariables>;

interface CreateEnergyLogRef {
  ...
  (dc: DataConnect, vars: CreateEnergyLogVariables): MutationRef<CreateEnergyLogData, CreateEnergyLogVariables>;
}
export const createEnergyLogRef: CreateEnergyLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createEnergyLogRef:
```typescript
const name = createEnergyLogRef.operationName;
console.log(name);
```

### Variables
The `CreateEnergyLog` mutation requires an argument of type `CreateEnergyLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateEnergyLogVariables {
  systemId: UUIDString;
  date: DateString;
  energyProducedKWh: number;
}
```
### Return Type
Recall that executing the `CreateEnergyLog` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateEnergyLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateEnergyLogData {
  energyLog_insert: EnergyLog_Key;
}
```
### Using `CreateEnergyLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createEnergyLog, CreateEnergyLogVariables } from '@dataconnect/generated';

// The `CreateEnergyLog` mutation requires an argument of type `CreateEnergyLogVariables`:
const createEnergyLogVars: CreateEnergyLogVariables = {
  systemId: ..., 
  date: ..., 
  energyProducedKWh: ..., 
};

// Call the `createEnergyLog()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createEnergyLog(createEnergyLogVars);
// Variables can be defined inline as well.
const { data } = await createEnergyLog({ systemId: ..., date: ..., energyProducedKWh: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createEnergyLog(dataConnect, createEnergyLogVars);

console.log(data.energyLog_insert);

// Or, you can use the `Promise` API.
createEnergyLog(createEnergyLogVars).then((response) => {
  const data = response.data;
  console.log(data.energyLog_insert);
});
```

### Using `CreateEnergyLog`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createEnergyLogRef, CreateEnergyLogVariables } from '@dataconnect/generated';

// The `CreateEnergyLog` mutation requires an argument of type `CreateEnergyLogVariables`:
const createEnergyLogVars: CreateEnergyLogVariables = {
  systemId: ..., 
  date: ..., 
  energyProducedKWh: ..., 
};

// Call the `createEnergyLogRef()` function to get a reference to the mutation.
const ref = createEnergyLogRef(createEnergyLogVars);
// Variables can be defined inline as well.
const ref = createEnergyLogRef({ systemId: ..., date: ..., energyProducedKWh: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createEnergyLogRef(dataConnect, createEnergyLogVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.energyLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.energyLog_insert);
});
```

## UpdateEnergyLog
You can execute the `UpdateEnergyLog` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateEnergyLog(vars: UpdateEnergyLogVariables): MutationPromise<UpdateEnergyLogData, UpdateEnergyLogVariables>;

interface UpdateEnergyLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEnergyLogVariables): MutationRef<UpdateEnergyLogData, UpdateEnergyLogVariables>;
}
export const updateEnergyLogRef: UpdateEnergyLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateEnergyLog(dc: DataConnect, vars: UpdateEnergyLogVariables): MutationPromise<UpdateEnergyLogData, UpdateEnergyLogVariables>;

interface UpdateEnergyLogRef {
  ...
  (dc: DataConnect, vars: UpdateEnergyLogVariables): MutationRef<UpdateEnergyLogData, UpdateEnergyLogVariables>;
}
export const updateEnergyLogRef: UpdateEnergyLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateEnergyLogRef:
```typescript
const name = updateEnergyLogRef.operationName;
console.log(name);
```

### Variables
The `UpdateEnergyLog` mutation requires an argument of type `UpdateEnergyLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateEnergyLogVariables {
  id: UUIDString;
  energyConsumedKWh?: number | null;
}
```
### Return Type
Recall that executing the `UpdateEnergyLog` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateEnergyLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateEnergyLogData {
  energyLog_update?: EnergyLog_Key | null;
}
```
### Using `UpdateEnergyLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateEnergyLog, UpdateEnergyLogVariables } from '@dataconnect/generated';

// The `UpdateEnergyLog` mutation requires an argument of type `UpdateEnergyLogVariables`:
const updateEnergyLogVars: UpdateEnergyLogVariables = {
  id: ..., 
  energyConsumedKWh: ..., // optional
};

// Call the `updateEnergyLog()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateEnergyLog(updateEnergyLogVars);
// Variables can be defined inline as well.
const { data } = await updateEnergyLog({ id: ..., energyConsumedKWh: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateEnergyLog(dataConnect, updateEnergyLogVars);

console.log(data.energyLog_update);

// Or, you can use the `Promise` API.
updateEnergyLog(updateEnergyLogVars).then((response) => {
  const data = response.data;
  console.log(data.energyLog_update);
});
```

### Using `UpdateEnergyLog`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateEnergyLogRef, UpdateEnergyLogVariables } from '@dataconnect/generated';

// The `UpdateEnergyLog` mutation requires an argument of type `UpdateEnergyLogVariables`:
const updateEnergyLogVars: UpdateEnergyLogVariables = {
  id: ..., 
  energyConsumedKWh: ..., // optional
};

// Call the `updateEnergyLogRef()` function to get a reference to the mutation.
const ref = updateEnergyLogRef(updateEnergyLogVars);
// Variables can be defined inline as well.
const ref = updateEnergyLogRef({ id: ..., energyConsumedKWh: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateEnergyLogRef(dataConnect, updateEnergyLogVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.energyLog_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.energyLog_update);
});
```

## DeleteEnergyLog
You can execute the `DeleteEnergyLog` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteEnergyLog(vars: DeleteEnergyLogVariables): MutationPromise<DeleteEnergyLogData, DeleteEnergyLogVariables>;

interface DeleteEnergyLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteEnergyLogVariables): MutationRef<DeleteEnergyLogData, DeleteEnergyLogVariables>;
}
export const deleteEnergyLogRef: DeleteEnergyLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteEnergyLog(dc: DataConnect, vars: DeleteEnergyLogVariables): MutationPromise<DeleteEnergyLogData, DeleteEnergyLogVariables>;

interface DeleteEnergyLogRef {
  ...
  (dc: DataConnect, vars: DeleteEnergyLogVariables): MutationRef<DeleteEnergyLogData, DeleteEnergyLogVariables>;
}
export const deleteEnergyLogRef: DeleteEnergyLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteEnergyLogRef:
```typescript
const name = deleteEnergyLogRef.operationName;
console.log(name);
```

### Variables
The `DeleteEnergyLog` mutation requires an argument of type `DeleteEnergyLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteEnergyLogVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteEnergyLog` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteEnergyLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteEnergyLogData {
  energyLog_delete?: EnergyLog_Key | null;
}
```
### Using `DeleteEnergyLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteEnergyLog, DeleteEnergyLogVariables } from '@dataconnect/generated';

// The `DeleteEnergyLog` mutation requires an argument of type `DeleteEnergyLogVariables`:
const deleteEnergyLogVars: DeleteEnergyLogVariables = {
  id: ..., 
};

// Call the `deleteEnergyLog()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteEnergyLog(deleteEnergyLogVars);
// Variables can be defined inline as well.
const { data } = await deleteEnergyLog({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteEnergyLog(dataConnect, deleteEnergyLogVars);

console.log(data.energyLog_delete);

// Or, you can use the `Promise` API.
deleteEnergyLog(deleteEnergyLogVars).then((response) => {
  const data = response.data;
  console.log(data.energyLog_delete);
});
```

### Using `DeleteEnergyLog`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteEnergyLogRef, DeleteEnergyLogVariables } from '@dataconnect/generated';

// The `DeleteEnergyLog` mutation requires an argument of type `DeleteEnergyLogVariables`:
const deleteEnergyLogVars: DeleteEnergyLogVariables = {
  id: ..., 
};

// Call the `deleteEnergyLogRef()` function to get a reference to the mutation.
const ref = deleteEnergyLogRef(deleteEnergyLogVars);
// Variables can be defined inline as well.
const ref = deleteEnergyLogRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteEnergyLogRef(dataConnect, deleteEnergyLogVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.energyLog_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.energyLog_delete);
});
```

## CreateMaintenanceRequest
You can execute the `CreateMaintenanceRequest` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createMaintenanceRequest(vars: CreateMaintenanceRequestVariables): MutationPromise<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;

interface CreateMaintenanceRequestRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMaintenanceRequestVariables): MutationRef<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;
}
export const createMaintenanceRequestRef: CreateMaintenanceRequestRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createMaintenanceRequest(dc: DataConnect, vars: CreateMaintenanceRequestVariables): MutationPromise<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;

interface CreateMaintenanceRequestRef {
  ...
  (dc: DataConnect, vars: CreateMaintenanceRequestVariables): MutationRef<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;
}
export const createMaintenanceRequestRef: CreateMaintenanceRequestRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createMaintenanceRequestRef:
```typescript
const name = createMaintenanceRequestRef.operationName;
console.log(name);
```

### Variables
The `CreateMaintenanceRequest` mutation requires an argument of type `CreateMaintenanceRequestVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateMaintenanceRequestVariables {
  systemId: UUIDString;
  issueDescription?: string | null;
}
```
### Return Type
Recall that executing the `CreateMaintenanceRequest` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateMaintenanceRequestData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateMaintenanceRequestData {
  maintenanceRequest_insert: MaintenanceRequest_Key;
}
```
### Using `CreateMaintenanceRequest`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createMaintenanceRequest, CreateMaintenanceRequestVariables } from '@dataconnect/generated';

// The `CreateMaintenanceRequest` mutation requires an argument of type `CreateMaintenanceRequestVariables`:
const createMaintenanceRequestVars: CreateMaintenanceRequestVariables = {
  systemId: ..., 
  issueDescription: ..., // optional
};

// Call the `createMaintenanceRequest()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createMaintenanceRequest(createMaintenanceRequestVars);
// Variables can be defined inline as well.
const { data } = await createMaintenanceRequest({ systemId: ..., issueDescription: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createMaintenanceRequest(dataConnect, createMaintenanceRequestVars);

console.log(data.maintenanceRequest_insert);

// Or, you can use the `Promise` API.
createMaintenanceRequest(createMaintenanceRequestVars).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequest_insert);
});
```

### Using `CreateMaintenanceRequest`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createMaintenanceRequestRef, CreateMaintenanceRequestVariables } from '@dataconnect/generated';

// The `CreateMaintenanceRequest` mutation requires an argument of type `CreateMaintenanceRequestVariables`:
const createMaintenanceRequestVars: CreateMaintenanceRequestVariables = {
  systemId: ..., 
  issueDescription: ..., // optional
};

// Call the `createMaintenanceRequestRef()` function to get a reference to the mutation.
const ref = createMaintenanceRequestRef(createMaintenanceRequestVars);
// Variables can be defined inline as well.
const ref = createMaintenanceRequestRef({ systemId: ..., issueDescription: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createMaintenanceRequestRef(dataConnect, createMaintenanceRequestVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.maintenanceRequest_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequest_insert);
});
```

## UpdateMaintenanceRequest
You can execute the `UpdateMaintenanceRequest` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateMaintenanceRequest(vars: UpdateMaintenanceRequestVariables): MutationPromise<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;

interface UpdateMaintenanceRequestRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMaintenanceRequestVariables): MutationRef<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;
}
export const updateMaintenanceRequestRef: UpdateMaintenanceRequestRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMaintenanceRequest(dc: DataConnect, vars: UpdateMaintenanceRequestVariables): MutationPromise<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;

interface UpdateMaintenanceRequestRef {
  ...
  (dc: DataConnect, vars: UpdateMaintenanceRequestVariables): MutationRef<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;
}
export const updateMaintenanceRequestRef: UpdateMaintenanceRequestRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMaintenanceRequestRef:
```typescript
const name = updateMaintenanceRequestRef.operationName;
console.log(name);
```

### Variables
The `UpdateMaintenanceRequest` mutation requires an argument of type `UpdateMaintenanceRequestVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateMaintenanceRequestVariables {
  id: UUIDString;
  status: string;
}
```
### Return Type
Recall that executing the `UpdateMaintenanceRequest` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMaintenanceRequestData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMaintenanceRequestData {
  maintenanceRequest_update?: MaintenanceRequest_Key | null;
}
```
### Using `UpdateMaintenanceRequest`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMaintenanceRequest, UpdateMaintenanceRequestVariables } from '@dataconnect/generated';

// The `UpdateMaintenanceRequest` mutation requires an argument of type `UpdateMaintenanceRequestVariables`:
const updateMaintenanceRequestVars: UpdateMaintenanceRequestVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateMaintenanceRequest()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMaintenanceRequest(updateMaintenanceRequestVars);
// Variables can be defined inline as well.
const { data } = await updateMaintenanceRequest({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMaintenanceRequest(dataConnect, updateMaintenanceRequestVars);

console.log(data.maintenanceRequest_update);

// Or, you can use the `Promise` API.
updateMaintenanceRequest(updateMaintenanceRequestVars).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequest_update);
});
```

### Using `UpdateMaintenanceRequest`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMaintenanceRequestRef, UpdateMaintenanceRequestVariables } from '@dataconnect/generated';

// The `UpdateMaintenanceRequest` mutation requires an argument of type `UpdateMaintenanceRequestVariables`:
const updateMaintenanceRequestVars: UpdateMaintenanceRequestVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateMaintenanceRequestRef()` function to get a reference to the mutation.
const ref = updateMaintenanceRequestRef(updateMaintenanceRequestVars);
// Variables can be defined inline as well.
const ref = updateMaintenanceRequestRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMaintenanceRequestRef(dataConnect, updateMaintenanceRequestVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.maintenanceRequest_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequest_update);
});
```

## DeleteMaintenanceRequest
You can execute the `DeleteMaintenanceRequest` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteMaintenanceRequest(vars: DeleteMaintenanceRequestVariables): MutationPromise<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;

interface DeleteMaintenanceRequestRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMaintenanceRequestVariables): MutationRef<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;
}
export const deleteMaintenanceRequestRef: DeleteMaintenanceRequestRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteMaintenanceRequest(dc: DataConnect, vars: DeleteMaintenanceRequestVariables): MutationPromise<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;

interface DeleteMaintenanceRequestRef {
  ...
  (dc: DataConnect, vars: DeleteMaintenanceRequestVariables): MutationRef<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;
}
export const deleteMaintenanceRequestRef: DeleteMaintenanceRequestRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteMaintenanceRequestRef:
```typescript
const name = deleteMaintenanceRequestRef.operationName;
console.log(name);
```

### Variables
The `DeleteMaintenanceRequest` mutation requires an argument of type `DeleteMaintenanceRequestVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteMaintenanceRequestVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteMaintenanceRequest` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteMaintenanceRequestData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteMaintenanceRequestData {
  maintenanceRequest_delete?: MaintenanceRequest_Key | null;
}
```
### Using `DeleteMaintenanceRequest`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteMaintenanceRequest, DeleteMaintenanceRequestVariables } from '@dataconnect/generated';

// The `DeleteMaintenanceRequest` mutation requires an argument of type `DeleteMaintenanceRequestVariables`:
const deleteMaintenanceRequestVars: DeleteMaintenanceRequestVariables = {
  id: ..., 
};

// Call the `deleteMaintenanceRequest()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteMaintenanceRequest(deleteMaintenanceRequestVars);
// Variables can be defined inline as well.
const { data } = await deleteMaintenanceRequest({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteMaintenanceRequest(dataConnect, deleteMaintenanceRequestVars);

console.log(data.maintenanceRequest_delete);

// Or, you can use the `Promise` API.
deleteMaintenanceRequest(deleteMaintenanceRequestVars).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequest_delete);
});
```

### Using `DeleteMaintenanceRequest`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteMaintenanceRequestRef, DeleteMaintenanceRequestVariables } from '@dataconnect/generated';

// The `DeleteMaintenanceRequest` mutation requires an argument of type `DeleteMaintenanceRequestVariables`:
const deleteMaintenanceRequestVars: DeleteMaintenanceRequestVariables = {
  id: ..., 
};

// Call the `deleteMaintenanceRequestRef()` function to get a reference to the mutation.
const ref = deleteMaintenanceRequestRef(deleteMaintenanceRequestVars);
// Variables can be defined inline as well.
const ref = deleteMaintenanceRequestRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteMaintenanceRequestRef(dataConnect, deleteMaintenanceRequestVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.maintenanceRequest_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.maintenanceRequest_delete);
});
```

## CreateAlert
You can execute the `CreateAlert` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createAlert(vars: CreateAlertVariables): MutationPromise<CreateAlertData, CreateAlertVariables>;

interface CreateAlertRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAlertVariables): MutationRef<CreateAlertData, CreateAlertVariables>;
}
export const createAlertRef: CreateAlertRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAlert(dc: DataConnect, vars: CreateAlertVariables): MutationPromise<CreateAlertData, CreateAlertVariables>;

interface CreateAlertRef {
  ...
  (dc: DataConnect, vars: CreateAlertVariables): MutationRef<CreateAlertData, CreateAlertVariables>;
}
export const createAlertRef: CreateAlertRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAlertRef:
```typescript
const name = createAlertRef.operationName;
console.log(name);
```

### Variables
The `CreateAlert` mutation requires an argument of type `CreateAlertVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAlertVariables {
  systemId: UUIDString;
  alertType: string;
}
```
### Return Type
Recall that executing the `CreateAlert` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAlertData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAlertData {
  alert_insert: Alert_Key;
}
```
### Using `CreateAlert`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAlert, CreateAlertVariables } from '@dataconnect/generated';

// The `CreateAlert` mutation requires an argument of type `CreateAlertVariables`:
const createAlertVars: CreateAlertVariables = {
  systemId: ..., 
  alertType: ..., 
};

// Call the `createAlert()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAlert(createAlertVars);
// Variables can be defined inline as well.
const { data } = await createAlert({ systemId: ..., alertType: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAlert(dataConnect, createAlertVars);

console.log(data.alert_insert);

// Or, you can use the `Promise` API.
createAlert(createAlertVars).then((response) => {
  const data = response.data;
  console.log(data.alert_insert);
});
```

### Using `CreateAlert`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAlertRef, CreateAlertVariables } from '@dataconnect/generated';

// The `CreateAlert` mutation requires an argument of type `CreateAlertVariables`:
const createAlertVars: CreateAlertVariables = {
  systemId: ..., 
  alertType: ..., 
};

// Call the `createAlertRef()` function to get a reference to the mutation.
const ref = createAlertRef(createAlertVars);
// Variables can be defined inline as well.
const ref = createAlertRef({ systemId: ..., alertType: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAlertRef(dataConnect, createAlertVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.alert_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.alert_insert);
});
```

## MarkAlertAsRead
You can execute the `MarkAlertAsRead` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markAlertAsRead(vars: MarkAlertAsReadVariables): MutationPromise<MarkAlertAsReadData, MarkAlertAsReadVariables>;

interface MarkAlertAsReadRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkAlertAsReadVariables): MutationRef<MarkAlertAsReadData, MarkAlertAsReadVariables>;
}
export const markAlertAsReadRef: MarkAlertAsReadRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markAlertAsRead(dc: DataConnect, vars: MarkAlertAsReadVariables): MutationPromise<MarkAlertAsReadData, MarkAlertAsReadVariables>;

interface MarkAlertAsReadRef {
  ...
  (dc: DataConnect, vars: MarkAlertAsReadVariables): MutationRef<MarkAlertAsReadData, MarkAlertAsReadVariables>;
}
export const markAlertAsReadRef: MarkAlertAsReadRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markAlertAsReadRef:
```typescript
const name = markAlertAsReadRef.operationName;
console.log(name);
```

### Variables
The `MarkAlertAsRead` mutation requires an argument of type `MarkAlertAsReadVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkAlertAsReadVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `MarkAlertAsRead` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkAlertAsReadData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkAlertAsReadData {
  alert_update?: Alert_Key | null;
}
```
### Using `MarkAlertAsRead`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markAlertAsRead, MarkAlertAsReadVariables } from '@dataconnect/generated';

// The `MarkAlertAsRead` mutation requires an argument of type `MarkAlertAsReadVariables`:
const markAlertAsReadVars: MarkAlertAsReadVariables = {
  id: ..., 
};

// Call the `markAlertAsRead()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markAlertAsRead(markAlertAsReadVars);
// Variables can be defined inline as well.
const { data } = await markAlertAsRead({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markAlertAsRead(dataConnect, markAlertAsReadVars);

console.log(data.alert_update);

// Or, you can use the `Promise` API.
markAlertAsRead(markAlertAsReadVars).then((response) => {
  const data = response.data;
  console.log(data.alert_update);
});
```

### Using `MarkAlertAsRead`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markAlertAsReadRef, MarkAlertAsReadVariables } from '@dataconnect/generated';

// The `MarkAlertAsRead` mutation requires an argument of type `MarkAlertAsReadVariables`:
const markAlertAsReadVars: MarkAlertAsReadVariables = {
  id: ..., 
};

// Call the `markAlertAsReadRef()` function to get a reference to the mutation.
const ref = markAlertAsReadRef(markAlertAsReadVars);
// Variables can be defined inline as well.
const ref = markAlertAsReadRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markAlertAsReadRef(dataConnect, markAlertAsReadVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.alert_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.alert_update);
});
```

## DeleteAlert
You can execute the `DeleteAlert` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteAlert(vars: DeleteAlertVariables): MutationPromise<DeleteAlertData, DeleteAlertVariables>;

interface DeleteAlertRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAlertVariables): MutationRef<DeleteAlertData, DeleteAlertVariables>;
}
export const deleteAlertRef: DeleteAlertRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteAlert(dc: DataConnect, vars: DeleteAlertVariables): MutationPromise<DeleteAlertData, DeleteAlertVariables>;

interface DeleteAlertRef {
  ...
  (dc: DataConnect, vars: DeleteAlertVariables): MutationRef<DeleteAlertData, DeleteAlertVariables>;
}
export const deleteAlertRef: DeleteAlertRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteAlertRef:
```typescript
const name = deleteAlertRef.operationName;
console.log(name);
```

### Variables
The `DeleteAlert` mutation requires an argument of type `DeleteAlertVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAlertVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAlert` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAlertData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAlertData {
  alert_delete?: Alert_Key | null;
}
```
### Using `DeleteAlert`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAlert, DeleteAlertVariables } from '@dataconnect/generated';

// The `DeleteAlert` mutation requires an argument of type `DeleteAlertVariables`:
const deleteAlertVars: DeleteAlertVariables = {
  id: ..., 
};

// Call the `deleteAlert()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteAlert(deleteAlertVars);
// Variables can be defined inline as well.
const { data } = await deleteAlert({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteAlert(dataConnect, deleteAlertVars);

console.log(data.alert_delete);

// Or, you can use the `Promise` API.
deleteAlert(deleteAlertVars).then((response) => {
  const data = response.data;
  console.log(data.alert_delete);
});
```

### Using `DeleteAlert`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteAlertRef, DeleteAlertVariables } from '@dataconnect/generated';

// The `DeleteAlert` mutation requires an argument of type `DeleteAlertVariables`:
const deleteAlertVars: DeleteAlertVariables = {
  id: ..., 
};

// Call the `deleteAlertRef()` function to get a reference to the mutation.
const ref = deleteAlertRef(deleteAlertVars);
// Variables can be defined inline as well.
const ref = deleteAlertRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteAlertRef(dataConnect, deleteAlertVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.alert_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.alert_delete);
});
```

