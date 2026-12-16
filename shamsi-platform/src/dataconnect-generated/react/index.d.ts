import { CreateUserData, UpdateUserData, UpdateUserVariables, DeleteUserData, GetUserData, ListUsersData, CreateSolarSystemData, CreateSolarSystemVariables, UpdateSolarSystemData, UpdateSolarSystemVariables, DeleteSolarSystemData, DeleteSolarSystemVariables, GetSolarSystemData, GetSolarSystemVariables, ListMySolarSystemsData, CreateEnergyLogData, CreateEnergyLogVariables, UpdateEnergyLogData, UpdateEnergyLogVariables, DeleteEnergyLogData, DeleteEnergyLogVariables, GetEnergyLogData, GetEnergyLogVariables, ListEnergyLogsData, ListEnergyLogsVariables, CreateMaintenanceRequestData, CreateMaintenanceRequestVariables, UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables, DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables, GetMaintenanceRequestData, GetMaintenanceRequestVariables, ListMaintenanceRequestsData, ListMaintenanceRequestsVariables, CreateAlertData, CreateAlertVariables, MarkAlertAsReadData, MarkAlertAsReadVariables, DeleteAlertData, DeleteAlertVariables, GetAlertData, GetAlertVariables, ListAlertsData, ListAlertsVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;

export function useUpdateUser(options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, UpdateUserVariables>): UseDataConnectMutationResult<UpdateUserData, UpdateUserVariables>;
export function useUpdateUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, UpdateUserVariables>): UseDataConnectMutationResult<UpdateUserData, UpdateUserVariables>;

export function useDeleteUser(options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;
export function useDeleteUser(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;

export function useGetUser(options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;
export function useGetUser(dc: DataConnect, options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;

export function useListUsers(options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;
export function useListUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;

export function useCreateSolarSystem(options?: useDataConnectMutationOptions<CreateSolarSystemData, FirebaseError, CreateSolarSystemVariables>): UseDataConnectMutationResult<CreateSolarSystemData, CreateSolarSystemVariables>;
export function useCreateSolarSystem(dc: DataConnect, options?: useDataConnectMutationOptions<CreateSolarSystemData, FirebaseError, CreateSolarSystemVariables>): UseDataConnectMutationResult<CreateSolarSystemData, CreateSolarSystemVariables>;

export function useUpdateSolarSystem(options?: useDataConnectMutationOptions<UpdateSolarSystemData, FirebaseError, UpdateSolarSystemVariables>): UseDataConnectMutationResult<UpdateSolarSystemData, UpdateSolarSystemVariables>;
export function useUpdateSolarSystem(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateSolarSystemData, FirebaseError, UpdateSolarSystemVariables>): UseDataConnectMutationResult<UpdateSolarSystemData, UpdateSolarSystemVariables>;

export function useDeleteSolarSystem(options?: useDataConnectMutationOptions<DeleteSolarSystemData, FirebaseError, DeleteSolarSystemVariables>): UseDataConnectMutationResult<DeleteSolarSystemData, DeleteSolarSystemVariables>;
export function useDeleteSolarSystem(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteSolarSystemData, FirebaseError, DeleteSolarSystemVariables>): UseDataConnectMutationResult<DeleteSolarSystemData, DeleteSolarSystemVariables>;

export function useGetSolarSystem(vars: GetSolarSystemVariables, options?: useDataConnectQueryOptions<GetSolarSystemData>): UseDataConnectQueryResult<GetSolarSystemData, GetSolarSystemVariables>;
export function useGetSolarSystem(dc: DataConnect, vars: GetSolarSystemVariables, options?: useDataConnectQueryOptions<GetSolarSystemData>): UseDataConnectQueryResult<GetSolarSystemData, GetSolarSystemVariables>;

export function useListMySolarSystems(options?: useDataConnectQueryOptions<ListMySolarSystemsData>): UseDataConnectQueryResult<ListMySolarSystemsData, undefined>;
export function useListMySolarSystems(dc: DataConnect, options?: useDataConnectQueryOptions<ListMySolarSystemsData>): UseDataConnectQueryResult<ListMySolarSystemsData, undefined>;

export function useCreateEnergyLog(options?: useDataConnectMutationOptions<CreateEnergyLogData, FirebaseError, CreateEnergyLogVariables>): UseDataConnectMutationResult<CreateEnergyLogData, CreateEnergyLogVariables>;
export function useCreateEnergyLog(dc: DataConnect, options?: useDataConnectMutationOptions<CreateEnergyLogData, FirebaseError, CreateEnergyLogVariables>): UseDataConnectMutationResult<CreateEnergyLogData, CreateEnergyLogVariables>;

export function useUpdateEnergyLog(options?: useDataConnectMutationOptions<UpdateEnergyLogData, FirebaseError, UpdateEnergyLogVariables>): UseDataConnectMutationResult<UpdateEnergyLogData, UpdateEnergyLogVariables>;
export function useUpdateEnergyLog(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateEnergyLogData, FirebaseError, UpdateEnergyLogVariables>): UseDataConnectMutationResult<UpdateEnergyLogData, UpdateEnergyLogVariables>;

export function useDeleteEnergyLog(options?: useDataConnectMutationOptions<DeleteEnergyLogData, FirebaseError, DeleteEnergyLogVariables>): UseDataConnectMutationResult<DeleteEnergyLogData, DeleteEnergyLogVariables>;
export function useDeleteEnergyLog(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteEnergyLogData, FirebaseError, DeleteEnergyLogVariables>): UseDataConnectMutationResult<DeleteEnergyLogData, DeleteEnergyLogVariables>;

export function useGetEnergyLog(vars: GetEnergyLogVariables, options?: useDataConnectQueryOptions<GetEnergyLogData>): UseDataConnectQueryResult<GetEnergyLogData, GetEnergyLogVariables>;
export function useGetEnergyLog(dc: DataConnect, vars: GetEnergyLogVariables, options?: useDataConnectQueryOptions<GetEnergyLogData>): UseDataConnectQueryResult<GetEnergyLogData, GetEnergyLogVariables>;

export function useListEnergyLogs(vars: ListEnergyLogsVariables, options?: useDataConnectQueryOptions<ListEnergyLogsData>): UseDataConnectQueryResult<ListEnergyLogsData, ListEnergyLogsVariables>;
export function useListEnergyLogs(dc: DataConnect, vars: ListEnergyLogsVariables, options?: useDataConnectQueryOptions<ListEnergyLogsData>): UseDataConnectQueryResult<ListEnergyLogsData, ListEnergyLogsVariables>;

export function useCreateMaintenanceRequest(options?: useDataConnectMutationOptions<CreateMaintenanceRequestData, FirebaseError, CreateMaintenanceRequestVariables>): UseDataConnectMutationResult<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;
export function useCreateMaintenanceRequest(dc: DataConnect, options?: useDataConnectMutationOptions<CreateMaintenanceRequestData, FirebaseError, CreateMaintenanceRequestVariables>): UseDataConnectMutationResult<CreateMaintenanceRequestData, CreateMaintenanceRequestVariables>;

export function useUpdateMaintenanceRequest(options?: useDataConnectMutationOptions<UpdateMaintenanceRequestData, FirebaseError, UpdateMaintenanceRequestVariables>): UseDataConnectMutationResult<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;
export function useUpdateMaintenanceRequest(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateMaintenanceRequestData, FirebaseError, UpdateMaintenanceRequestVariables>): UseDataConnectMutationResult<UpdateMaintenanceRequestData, UpdateMaintenanceRequestVariables>;

export function useDeleteMaintenanceRequest(options?: useDataConnectMutationOptions<DeleteMaintenanceRequestData, FirebaseError, DeleteMaintenanceRequestVariables>): UseDataConnectMutationResult<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;
export function useDeleteMaintenanceRequest(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteMaintenanceRequestData, FirebaseError, DeleteMaintenanceRequestVariables>): UseDataConnectMutationResult<DeleteMaintenanceRequestData, DeleteMaintenanceRequestVariables>;

export function useGetMaintenanceRequest(vars: GetMaintenanceRequestVariables, options?: useDataConnectQueryOptions<GetMaintenanceRequestData>): UseDataConnectQueryResult<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;
export function useGetMaintenanceRequest(dc: DataConnect, vars: GetMaintenanceRequestVariables, options?: useDataConnectQueryOptions<GetMaintenanceRequestData>): UseDataConnectQueryResult<GetMaintenanceRequestData, GetMaintenanceRequestVariables>;

export function useListMaintenanceRequests(vars: ListMaintenanceRequestsVariables, options?: useDataConnectQueryOptions<ListMaintenanceRequestsData>): UseDataConnectQueryResult<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;
export function useListMaintenanceRequests(dc: DataConnect, vars: ListMaintenanceRequestsVariables, options?: useDataConnectQueryOptions<ListMaintenanceRequestsData>): UseDataConnectQueryResult<ListMaintenanceRequestsData, ListMaintenanceRequestsVariables>;

export function useCreateAlert(options?: useDataConnectMutationOptions<CreateAlertData, FirebaseError, CreateAlertVariables>): UseDataConnectMutationResult<CreateAlertData, CreateAlertVariables>;
export function useCreateAlert(dc: DataConnect, options?: useDataConnectMutationOptions<CreateAlertData, FirebaseError, CreateAlertVariables>): UseDataConnectMutationResult<CreateAlertData, CreateAlertVariables>;

export function useMarkAlertAsRead(options?: useDataConnectMutationOptions<MarkAlertAsReadData, FirebaseError, MarkAlertAsReadVariables>): UseDataConnectMutationResult<MarkAlertAsReadData, MarkAlertAsReadVariables>;
export function useMarkAlertAsRead(dc: DataConnect, options?: useDataConnectMutationOptions<MarkAlertAsReadData, FirebaseError, MarkAlertAsReadVariables>): UseDataConnectMutationResult<MarkAlertAsReadData, MarkAlertAsReadVariables>;

export function useDeleteAlert(options?: useDataConnectMutationOptions<DeleteAlertData, FirebaseError, DeleteAlertVariables>): UseDataConnectMutationResult<DeleteAlertData, DeleteAlertVariables>;
export function useDeleteAlert(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteAlertData, FirebaseError, DeleteAlertVariables>): UseDataConnectMutationResult<DeleteAlertData, DeleteAlertVariables>;

export function useGetAlert(vars: GetAlertVariables, options?: useDataConnectQueryOptions<GetAlertData>): UseDataConnectQueryResult<GetAlertData, GetAlertVariables>;
export function useGetAlert(dc: DataConnect, vars: GetAlertVariables, options?: useDataConnectQueryOptions<GetAlertData>): UseDataConnectQueryResult<GetAlertData, GetAlertVariables>;

export function useListAlerts(vars: ListAlertsVariables, options?: useDataConnectQueryOptions<ListAlertsData>): UseDataConnectQueryResult<ListAlertsData, ListAlertsVariables>;
export function useListAlerts(dc: DataConnect, vars: ListAlertsVariables, options?: useDataConnectQueryOptions<ListAlertsData>): UseDataConnectQueryResult<ListAlertsData, ListAlertsVariables>;
