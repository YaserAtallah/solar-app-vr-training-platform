import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Alert_Key {
  id: UUIDString;
  __typename?: 'Alert_Key';
}

export interface CreateAlertData {
  alert_insert: Alert_Key;
}

export interface CreateAlertVariables {
  systemId: UUIDString;
  alertType: string;
}

export interface CreateEnergyLogData {
  energyLog_insert: EnergyLog_Key;
}

export interface CreateEnergyLogVariables {
  systemId: UUIDString;
  date: DateString;
  energyProducedKWh: number;
}

export interface CreateMaintenanceRequestData {
  maintenanceRequest_insert: MaintenanceRequest_Key;
}

export interface CreateMaintenanceRequestVariables {
  systemId: UUIDString;
  issueDescription?: string | null;
}

export interface CreateSolarSystemData {
  solarSystem_insert: SolarSystem_Key;
}

export interface CreateSolarSystemVariables {
  installationDate: DateString;
  capacityKW: number;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface DeleteAlertData {
  alert_delete?: Alert_Key | null;
}

export interface DeleteAlertVariables {
  id: UUIDString;
}

export interface DeleteEnergyLogData {
  energyLog_delete?: EnergyLog_Key | null;
}

export interface DeleteEnergyLogVariables {
  id: UUIDString;
}

export interface DeleteMaintenanceRequestData {
  maintenanceRequest_delete?: MaintenanceRequest_Key | null;
}

export interface DeleteMaintenanceRequestVariables {
  id: UUIDString;
}

export interface DeleteSolarSystemData {
  solarSystem_delete?: SolarSystem_Key | null;
}

export interface DeleteSolarSystemVariables {
  id: UUIDString;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface EnergyLog_Key {
  id: UUIDString;
  __typename?: 'EnergyLog_Key';
}

export interface GetAlertData {
  alert?: {
    alertType: string;
    severityLevel?: string | null;
    isRead?: boolean | null;
  };
}

export interface GetAlertVariables {
  id: UUIDString;
}

export interface GetEnergyLogData {
  energyLog?: {
    date: DateString;
    energyProducedKWh: number;
    energyConsumedKWh?: number | null;
  };
}

export interface GetEnergyLogVariables {
  id: UUIDString;
}

export interface GetMaintenanceRequestData {
  maintenanceRequest?: {
    status: string;
    issueDescription?: string | null;
    requestDate: TimestampString;
  };
}

export interface GetMaintenanceRequestVariables {
  id: UUIDString;
}

export interface GetSolarSystemData {
  solarSystem?: {
    capacityKW: number;
    status?: string | null;
    installationDate: DateString;
  };
}

export interface GetSolarSystemVariables {
  id: UUIDString;
}

export interface GetUserData {
  user?: {
    name: string;
    email: string;
    role: string;
    location?: string | null;
  };
}

export interface ListAlertsData {
  alerts: ({
    id: UUIDString;
    alertType: string;
    severityLevel?: string | null;
    isRead?: boolean | null;
  } & Alert_Key)[];
}

export interface ListAlertsVariables {
  systemId: UUIDString;
}

export interface ListEnergyLogsData {
  energyLogs: ({
    date: DateString;
    energyProducedKWh: number;
  })[];
}

export interface ListEnergyLogsVariables {
  systemId: UUIDString;
}

export interface ListMaintenanceRequestsData {
  maintenanceRequests: ({
    id: UUIDString;
    status: string;
    requestDate: TimestampString;
  } & MaintenanceRequest_Key)[];
}

export interface ListMaintenanceRequestsVariables {
  systemId: UUIDString;
}

export interface ListMySolarSystemsData {
  solarSystems: ({
    id: UUIDString;
    capacityKW: number;
    status?: string | null;
  } & SolarSystem_Key)[];
}

export interface ListUsersData {
  users: ({
    name: string;
    email: string;
    role: string;
  })[];
}

export interface MaintenanceRequest_Key {
  id: UUIDString;
  __typename?: 'MaintenanceRequest_Key';
}

export interface MarkAlertAsReadData {
  alert_update?: Alert_Key | null;
}

export interface MarkAlertAsReadVariables {
  id: UUIDString;
}

export interface SolarSystem_Key {
  id: UUIDString;
  __typename?: 'SolarSystem_Key';
}

export interface UpdateEnergyLogData {
  energyLog_update?: EnergyLog_Key | null;
}

export interface UpdateEnergyLogVariables {
  id: UUIDString;
  energyConsumedKWh?: number | null;
}

export interface UpdateMaintenanceRequestData {
  maintenanceRequest_update?: MaintenanceRequest_Key | null;
}

export interface UpdateMaintenanceRequestVariables {
  id: UUIDString;
  status: string;
}

export interface UpdateSolarSystemData {
  solarSystem_update?: SolarSystem_Key | null;
}

export interface UpdateSolarSystemVariables {
  id: UUIDString;
  status?: string | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  name: string;
  location?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface CreateSolarSystemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSolarSystemVariables): MutationRef<CreateSolarSystemData, CreateSolarSystemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateSolarSystemVariables): MutationRef<CreateSolarSystemData, CreateSolarSystemVariables>;
  operationName: string;
}
export const createSolarSystemRef: CreateSolarSystemRef;

export function createSolarSystem(vars: CreateSolarSystemVariables): MutationPromise<CreateSolarSystemData, CreateSolarSystemVariables>;
export function createSolarSystem(dc: DataConnect, vars: CreateSolarSystemVariables): MutationPromise<CreateSolarSystemData, CreateSolarSystemVariables>;

interface UpdateSolarSystemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSolarSystemVariables): MutationRef<UpdateSolarSystemData, UpdateSolarSystemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateSolarSystemVariables): MutationRef<UpdateSolarSystemData, UpdateSolarSystemVariables>;
  operationName: string;
}
export const updateSolarSystemRef: UpdateSolarSystemRef;

export function updateSolarSystem(vars: UpdateSolarSystemVariables): MutationPromise<UpdateSolarSystemData, UpdateSolarSystemVariables>;
export function updateSolarSystem(dc: DataConnect, vars: UpdateSolarSystemVariables): MutationPromise<UpdateSolarSystemData, UpdateSolarSystemVariables>;

interface DeleteSolarSystemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteSolarSystemVariables): MutationRef<DeleteSolarSystemData, DeleteSolarSystemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteSolarSystemVariables): MutationRef<DeleteSolarSystemData, DeleteSolarSystemVariables>;
  operationName: string;
}
export const deleteSolarSystemRef: DeleteSolarSystemRef;

export function deleteSolarSystem(vars: DeleteSolarSystemVariables): MutationPromise<DeleteSolarSystemData, DeleteSolarSystemVariables>;
export function deleteSolarSystem(dc: DataConnect, vars: DeleteSolarSystemVariables): MutationPromise<DeleteSolarSystemData, DeleteSolarSystemVariables>;

interface GetSolarSystemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSolarSystemVariables): QueryRef<GetSolarSystemData, GetSolarSystemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSolarSystemVariables): QueryRef<GetSolarSystemData, GetSolarSystemVariables>;
  operationName: string;
}
export const getSolarSystemRef: GetSolarSystemRef;

export function getSolarSystem(vars: GetSolarSystemVariables, options?: ExecuteQueryOptions): QueryPromise<GetSolarSystemData, GetSolarSystemVariables>;
export function getSolarSystem(dc: DataConnect, vars: GetSolarSystemVariables, options?: ExecuteQueryOptions): QueryPromise<GetSolarSystemData, GetSolarSystemVariables>;

interface ListMySolarSystemsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMySolarSystemsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMySolarSystemsData, undefined>;
  operationName: string;
}
export const listMySolarSystemsRef: ListMySolarSystemsRef;

export function listMySolarSystems(options?: ExecuteQueryOptions): QueryPromise<ListMySolarSystemsData, undefined>;
export function listMySolarSystems(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMySolarSystemsData, undefined>;

interface CreateEnergyLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEnergyLogVariables): MutationRef<CreateEnergyLogData, CreateEnergyLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateEnergyLogVariables): MutationRef<CreateEnergyLogData, CreateEnergyLogVariables>;
  operationName: string;
}
export const createEnergyLogRef: CreateEnergyLogRef;

export function createEnergyLog(vars: CreateEnergyLogVariables): MutationPromise<CreateEnergyLogData, CreateEnergyLogVariables>;
export function createEnergyLog(dc: DataConnect, vars: CreateEnergyLogVariables): MutationPromise<CreateEnergyLogData, CreateEnergyLogVariables>;

interface UpdateEnergyLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEnergyLogVariables): MutationRef<UpdateEnergyLogData, UpdateEnergyLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateEnergyLogVariables): MutationRef<UpdateEnergyLogData, UpdateEnergyLogVariables>;
  operationName: string;
}
export const updateEnergyLogRef: UpdateEnergyLogRef;

export function updateEnergyLog(vars: UpdateEnergyLogVariables): MutationPromise<UpdateEnergyLogData, UpdateEnergyLogVariables>;
export function updateEnergyLog(dc: DataConnect, vars: UpdateEnergyLogVariables): MutationPromise<UpdateEnergyLogData, UpdateEnergyLogVariables>;

interface DeleteEnergyLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteEnergyLogVariables): MutationRef<DeleteEnergyLogData, DeleteEnergyLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteEnergyLogVariables): MutationRef<DeleteEnergyLogData, DeleteEnergyLogVariables>;
  operationName: string;
}
export const deleteEnergyLogRef: DeleteEnergyLogRef;

export function deleteEnergyLog(vars: DeleteEnergyLogVariables): MutationPromise<DeleteEnergyLogData, DeleteEnergyLogVariables>;
export function deleteEnergyLog(dc: DataConnect, vars: DeleteEnergyLogVariables): MutationPromise<DeleteEnergyLogData, DeleteEnergyLogVariables>;

interface GetEnergyLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetEnergyLogVariables): QueryRef<GetEnergyLogData, GetEnergyLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetEnergyLogVariables): QueryRef<GetEnergyLogData, GetEnergyLogVariables>;
  operationName: string;
}
export const getEnergyLogRef: GetEnergyLogRef;

export function getEnergyLog(vars: GetEnergyLogVariables, options?: ExecuteQueryOptions): QueryPromise<GetEnergyLogData, GetEnergyLogVariables>;
export function getEnergyLog(dc: DataConnect, vars: GetEnergyLogVariables, options?: ExecuteQueryOptions): QueryPromise<GetEnergyLogData, GetEnergyLogVariables>;

interface ListEnergyLogsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListEnergyLogsVariables): QueryRef<ListEnergyLogsData, ListEnergyLogsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListEnergyLogsVariables): QueryRef<ListEnergyLogsData, ListEnergyLogsVariables>;
  operationName: string;
}
export const listEnergyLogsRef: ListEnergyLogsRef;

export function listEnergyLogs(vars: ListEnergyLogsVariables, options?: ExecuteQueryOptions): QueryPromise<ListEnergyLogsData, ListEnergyLogsVariables>;
export function listEnergyLogs(dc: DataConnect, vars: ListEnergyLogsVariables, options?: ExecuteQueryOptions): QueryPromise<ListEnergyLogsData, ListEnergyLogsVariables>;

interface CreateMaintenanceRequestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMaintenanceRequestVariables): MutationRef<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateMaintenanceRequestVariables): MutationRef<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;
  operationName: string;
}
export const createMaintenanceRequestRef: CreateMaintenanceRequestRef;

export function createMaintenanceRequest(vars: CreateMaintenanceRequestVariables): MutationPromise<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;
export function createMaintenanceRequest(dc: DataConnect, vars: CreateMaintenanceRequestVariables): MutationPromise<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;

interface UpdateMaintenanceRequestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMaintenanceRequestVariables): MutationRef<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMaintenanceRequestVariables): MutationRef<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;
  operationName: string;
}
export const updateMaintenanceRequestRef: UpdateMaintenanceRequestRef;

export function updateMaintenanceRequest(vars: UpdateMaintenanceRequestVariables): MutationPromise<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;
export function updateMaintenanceRequest(dc: DataConnect, vars: UpdateMaintenanceRequestVariables): MutationPromise<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;

interface DeleteMaintenanceRequestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMaintenanceRequestVariables): MutationRef<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteMaintenanceRequestVariables): MutationRef<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;
  operationName: string;
}
export const deleteMaintenanceRequestRef: DeleteMaintenanceRequestRef;

export function deleteMaintenanceRequest(vars: DeleteMaintenanceRequestVariables): MutationPromise<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;
export function deleteMaintenanceRequest(dc: DataConnect, vars: DeleteMaintenanceRequestVariables): MutationPromise<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;

interface GetMaintenanceRequestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMaintenanceRequestVariables): QueryRef<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMaintenanceRequestVariables): QueryRef<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;
  operationName: string;
}
export const getMaintenanceRequestRef: GetMaintenanceRequestRef;

export function getMaintenanceRequest(vars: GetMaintenanceRequestVariables, options?: ExecuteQueryOptions): QueryPromise<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;
export function getMaintenanceRequest(dc: DataConnect, vars: GetMaintenanceRequestVariables, options?: ExecuteQueryOptions): QueryPromise<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;

interface ListMaintenanceRequestsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMaintenanceRequestsVariables): QueryRef<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListMaintenanceRequestsVariables): QueryRef<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;
  operationName: string;
}
export const listMaintenanceRequestsRef: ListMaintenanceRequestsRef;

export function listMaintenanceRequests(vars: ListMaintenanceRequestsVariables, options?: ExecuteQueryOptions): QueryPromise<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;
export function listMaintenanceRequests(dc: DataConnect, vars: ListMaintenanceRequestsVariables, options?: ExecuteQueryOptions): QueryPromise<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;

interface CreateAlertRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAlertVariables): MutationRef<CreateAlertData, CreateAlertVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAlertVariables): MutationRef<CreateAlertData, CreateAlertVariables>;
  operationName: string;
}
export const createAlertRef: CreateAlertRef;

export function createAlert(vars: CreateAlertVariables): MutationPromise<CreateAlertData, CreateAlertVariables>;
export function createAlert(dc: DataConnect, vars: CreateAlertVariables): MutationPromise<CreateAlertData, CreateAlertVariables>;

interface MarkAlertAsReadRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkAlertAsReadVariables): MutationRef<MarkAlertAsReadData, MarkAlertAsReadVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkAlertAsReadVariables): MutationRef<MarkAlertAsReadData, MarkAlertAsReadVariables>;
  operationName: string;
}
export const markAlertAsReadRef: MarkAlertAsReadRef;

export function markAlertAsRead(vars: MarkAlertAsReadVariables): MutationPromise<MarkAlertAsReadData, MarkAlertAsReadVariables>;
export function markAlertAsRead(dc: DataConnect, vars: MarkAlertAsReadVariables): MutationPromise<MarkAlertAsReadData, MarkAlertAsReadVariables>;

interface DeleteAlertRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAlertVariables): MutationRef<DeleteAlertData, DeleteAlertVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAlertVariables): MutationRef<DeleteAlertData, DeleteAlertVariables>;
  operationName: string;
}
export const deleteAlertRef: DeleteAlertRef;

export function deleteAlert(vars: DeleteAlertVariables): MutationPromise<DeleteAlertData, DeleteAlertVariables>;
export function deleteAlert(dc: DataConnect, vars: DeleteAlertVariables): MutationPromise<DeleteAlertData, DeleteAlertVariables>;

interface GetAlertRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAlertVariables): QueryRef<GetAlertData, GetAlertVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAlertVariables): QueryRef<GetAlertData, GetAlertVariables>;
  operationName: string;
}
export const getAlertRef: GetAlertRef;

export function getAlert(vars: GetAlertVariables, options?: ExecuteQueryOptions): QueryPromise<GetAlertData, GetAlertVariables>;
export function getAlert(dc: DataConnect, vars: GetAlertVariables, options?: ExecuteQueryOptions): QueryPromise<GetAlertData, GetAlertVariables>;

interface ListAlertsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListAlertsVariables): QueryRef<ListAlertsData, ListAlertsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListAlertsVariables): QueryRef<ListAlertsData, ListAlertsVariables>;
  operationName: string;
}
export const listAlertsRef: ListAlertsRef;

export function listAlerts(vars: ListAlertsVariables, options?: ExecuteQueryOptions): QueryPromise<ListAlertsData, ListAlertsVariables>;
export function listAlerts(dc: DataConnect, vars: ListAlertsVariables, options?: ExecuteQueryOptions): QueryPromise<ListAlertsData, ListAlertsVariables>;

