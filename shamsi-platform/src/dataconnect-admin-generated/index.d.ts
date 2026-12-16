import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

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

/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function createUser(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;
/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function createUser(options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function updateUser(dc: DataConnect, vars: UpdateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateUser(vars: UpdateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteUser' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteUser(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteUserData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteUser(options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteUserData>>;

/** Generated Node Admin SDK operation action function for the 'GetUser' Query. Allow users to execute without passing in DataConnect. */
export function getUser(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserData>>;
/** Generated Node Admin SDK operation action function for the 'GetUser' Query. Allow users to pass in custom DataConnect instances. */
export function getUser(options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserData>>;

/** Generated Node Admin SDK operation action function for the 'ListUsers' Query. Allow users to execute without passing in DataConnect. */
export function listUsers(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListUsersData>>;
/** Generated Node Admin SDK operation action function for the 'ListUsers' Query. Allow users to pass in custom DataConnect instances. */
export function listUsers(options?: OperationOptions): Promise<ExecuteOperationResponse<ListUsersData>>;

/** Generated Node Admin SDK operation action function for the 'CreateSolarSystem' Mutation. Allow users to execute without passing in DataConnect. */
export function createSolarSystem(dc: DataConnect, vars: CreateSolarSystemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateSolarSystemData>>;
/** Generated Node Admin SDK operation action function for the 'CreateSolarSystem' Mutation. Allow users to pass in custom DataConnect instances. */
export function createSolarSystem(vars: CreateSolarSystemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateSolarSystemData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateSolarSystem' Mutation. Allow users to execute without passing in DataConnect. */
export function updateSolarSystem(dc: DataConnect, vars: UpdateSolarSystemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateSolarSystemData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateSolarSystem' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateSolarSystem(vars: UpdateSolarSystemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateSolarSystemData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteSolarSystem' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteSolarSystem(dc: DataConnect, vars: DeleteSolarSystemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteSolarSystemData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteSolarSystem' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteSolarSystem(vars: DeleteSolarSystemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteSolarSystemData>>;

/** Generated Node Admin SDK operation action function for the 'GetSolarSystem' Query. Allow users to execute without passing in DataConnect. */
export function getSolarSystem(dc: DataConnect, vars: GetSolarSystemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetSolarSystemData>>;
/** Generated Node Admin SDK operation action function for the 'GetSolarSystem' Query. Allow users to pass in custom DataConnect instances. */
export function getSolarSystem(vars: GetSolarSystemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetSolarSystemData>>;

/** Generated Node Admin SDK operation action function for the 'ListMySolarSystems' Query. Allow users to execute without passing in DataConnect. */
export function listMySolarSystems(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListMySolarSystemsData>>;
/** Generated Node Admin SDK operation action function for the 'ListMySolarSystems' Query. Allow users to pass in custom DataConnect instances. */
export function listMySolarSystems(options?: OperationOptions): Promise<ExecuteOperationResponse<ListMySolarSystemsData>>;

/** Generated Node Admin SDK operation action function for the 'CreateEnergyLog' Mutation. Allow users to execute without passing in DataConnect. */
export function createEnergyLog(dc: DataConnect, vars: CreateEnergyLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateEnergyLogData>>;
/** Generated Node Admin SDK operation action function for the 'CreateEnergyLog' Mutation. Allow users to pass in custom DataConnect instances. */
export function createEnergyLog(vars: CreateEnergyLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateEnergyLogData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateEnergyLog' Mutation. Allow users to execute without passing in DataConnect. */
export function updateEnergyLog(dc: DataConnect, vars: UpdateEnergyLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateEnergyLogData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateEnergyLog' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateEnergyLog(vars: UpdateEnergyLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateEnergyLogData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteEnergyLog' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteEnergyLog(dc: DataConnect, vars: DeleteEnergyLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteEnergyLogData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteEnergyLog' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteEnergyLog(vars: DeleteEnergyLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteEnergyLogData>>;

/** Generated Node Admin SDK operation action function for the 'GetEnergyLog' Query. Allow users to execute without passing in DataConnect. */
export function getEnergyLog(dc: DataConnect, vars: GetEnergyLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetEnergyLogData>>;
/** Generated Node Admin SDK operation action function for the 'GetEnergyLog' Query. Allow users to pass in custom DataConnect instances. */
export function getEnergyLog(vars: GetEnergyLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetEnergyLogData>>;

/** Generated Node Admin SDK operation action function for the 'ListEnergyLogs' Query. Allow users to execute without passing in DataConnect. */
export function listEnergyLogs(dc: DataConnect, vars: ListEnergyLogsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEnergyLogsData>>;
/** Generated Node Admin SDK operation action function for the 'ListEnergyLogs' Query. Allow users to pass in custom DataConnect instances. */
export function listEnergyLogs(vars: ListEnergyLogsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEnergyLogsData>>;

/** Generated Node Admin SDK operation action function for the 'CreateMaintenanceRequest' Mutation. Allow users to execute without passing in DataConnect. */
export function createMaintenanceRequest(dc: DataConnect, vars: CreateMaintenanceRequestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateMaintenanceRequestData>>;
/** Generated Node Admin SDK operation action function for the 'CreateMaintenanceRequest' Mutation. Allow users to pass in custom DataConnect instances. */
export function createMaintenanceRequest(vars: CreateMaintenanceRequestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateMaintenanceRequestData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateMaintenanceRequest' Mutation. Allow users to execute without passing in DataConnect. */
export function updateMaintenanceRequest(dc: DataConnect, vars: UpdateMaintenanceRequestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateMaintenanceRequestData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateMaintenanceRequest' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateMaintenanceRequest(vars: UpdateMaintenanceRequestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateMaintenanceRequestData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteMaintenanceRequest' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteMaintenanceRequest(dc: DataConnect, vars: DeleteMaintenanceRequestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteMaintenanceRequestData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteMaintenanceRequest' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteMaintenanceRequest(vars: DeleteMaintenanceRequestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteMaintenanceRequestData>>;

/** Generated Node Admin SDK operation action function for the 'GetMaintenanceRequest' Query. Allow users to execute without passing in DataConnect. */
export function getMaintenanceRequest(dc: DataConnect, vars: GetMaintenanceRequestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetMaintenanceRequestData>>;
/** Generated Node Admin SDK operation action function for the 'GetMaintenanceRequest' Query. Allow users to pass in custom DataConnect instances. */
export function getMaintenanceRequest(vars: GetMaintenanceRequestVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetMaintenanceRequestData>>;

/** Generated Node Admin SDK operation action function for the 'ListMaintenanceRequests' Query. Allow users to execute without passing in DataConnect. */
export function listMaintenanceRequests(dc: DataConnect, vars: ListMaintenanceRequestsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListMaintenanceRequestsData>>;
/** Generated Node Admin SDK operation action function for the 'ListMaintenanceRequests' Query. Allow users to pass in custom DataConnect instances. */
export function listMaintenanceRequests(vars: ListMaintenanceRequestsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListMaintenanceRequestsData>>;

/** Generated Node Admin SDK operation action function for the 'CreateAlert' Mutation. Allow users to execute without passing in DataConnect. */
export function createAlert(dc: DataConnect, vars: CreateAlertVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateAlertData>>;
/** Generated Node Admin SDK operation action function for the 'CreateAlert' Mutation. Allow users to pass in custom DataConnect instances. */
export function createAlert(vars: CreateAlertVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateAlertData>>;

/** Generated Node Admin SDK operation action function for the 'MarkAlertAsRead' Mutation. Allow users to execute without passing in DataConnect. */
export function markAlertAsRead(dc: DataConnect, vars: MarkAlertAsReadVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<MarkAlertAsReadData>>;
/** Generated Node Admin SDK operation action function for the 'MarkAlertAsRead' Mutation. Allow users to pass in custom DataConnect instances. */
export function markAlertAsRead(vars: MarkAlertAsReadVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<MarkAlertAsReadData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteAlert' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteAlert(dc: DataConnect, vars: DeleteAlertVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteAlertData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteAlert' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteAlert(vars: DeleteAlertVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteAlertData>>;

/** Generated Node Admin SDK operation action function for the 'GetAlert' Query. Allow users to execute without passing in DataConnect. */
export function getAlert(dc: DataConnect, vars: GetAlertVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetAlertData>>;
/** Generated Node Admin SDK operation action function for the 'GetAlert' Query. Allow users to pass in custom DataConnect instances. */
export function getAlert(vars: GetAlertVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetAlertData>>;

/** Generated Node Admin SDK operation action function for the 'ListAlerts' Query. Allow users to execute without passing in DataConnect. */
export function listAlerts(dc: DataConnect, vars: ListAlertsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAlertsData>>;
/** Generated Node Admin SDK operation action function for the 'ListAlerts' Query. Allow users to pass in custom DataConnect instances. */
export function listAlerts(vars: ListAlertsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAlertsData>>;

