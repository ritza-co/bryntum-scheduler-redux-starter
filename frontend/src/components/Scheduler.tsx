import {
    // useEffect, useMemo,
    useRef } from 'react';
import { BryntumSchedulerPro } from '@bryntum/schedulerpro-react';
// import { ResourceModel, EventModel, AssignmentModel, Grid, Store, Model } from '@bryntum/schedulerpro';
import { schedulerproConfig } from '../schedulerproConfig.ts';
// import { dataApi, useSyncDataMutation } from '../services/data.ts';


// type SyncData = {
//     source  : Grid;
//     store   : Store;
//     action  : 'remove' | 'removeAll' | 'add' | 'clearchanges' |    'filter' | 'update' | 'dataset' | 'replace';
//     records : Model[];
//     changes : object;
// };

// type SyncDataRecord<T = Model> = T & {
//   data?: T;
// };

// type SyncPayload = {
//   requestId: string;
//     assignments?: {
//     added?: Partial<AssignmentModel>[],
//     removed?: { id: string | number }[],
//     updated?: Partial<AssignmentModel>[]
//   };
//     events?: {
//     added?: Partial<EventModel>[],
//     removed?: { id: string | number }[],
//     updated?: Partial<EventModel>[]
//   };
//   resources?: {
//     added?: Partial<ResourceModel>[],
//     removed?: { id: string | number }[],
//     updated?: Partial<ResourceModel>[]
//   };
// };

export default function SchedulerComponent() {

    const schedulerRef = useRef<BryntumSchedulerPro>(null);

    // const disableCreate = false;

    // // RTK Query will automatically fetch data on mount, re-fetch when parameters change, provide {data, isLoading} values in the result, and re-render the component as those values change:
    // const [trigger, { data, isLoading, isError, isUninitialized }] =
    //     dataApi.useLazyGetDataByNameQuery();

    // const [syncDataMutation] = useSyncDataMutation();

    // // Memoize data to ensure React detects changes
    // const events = useMemo(() => data?.events || [], [data?.events]);
    // const resources = useMemo(() => data?.resources || [], [data?.resources]);
    // const assignments = useMemo(() => data?.assignments || [], [data?.assignments]);

    // // Triggers loading dataset.
    // useEffect(() => {
    //     trigger(undefined);
    // }, [trigger]);

    // function onBeforeDragCreate() {
    //     disableCreate = true;
    // }
    // function onAfterDragCreate() {
    //     disableCreate = false;
    // }

    // const syncData = async({ store, action, records }: SyncData) => {
    //     if (!data) return;

    //     const storeId = store.id;
    //     const resources: ResourceModel[] = data.resources;
    //     const events: EventModel[] = data.events;
    //     const assignments: AssignmentModel[] = data.assignments;

    //     // Build sync payload for Redux
    //     const syncPayload: SyncPayload = {
    //         requestId : Date.now().toString()
    //     };

    //     if (storeId === 'resources') {
    //         if (action === 'add') {
    //             const resourcesIds = resources.map((obj) => obj.id);
    //             const resourcesToAdd = [];

    //             for (let i = 0; i < records.length; i++) {
    //                 const record = records[i] as SyncDataRecord<ResourceModel>;
    //                 const recordData = record.data;
    //                 if (!recordData) return;
    //                 const resourceExists = resourcesIds.includes(recordData.id);
    //                 if (resourceExists) return;

    //                 const { id, ...newResource } = recordData;
    //                 const resourceWithPhantom = { ...newResource, $PhantomId : id };
    //                 resourcesToAdd.push(resourceWithPhantom);
    //             }

    //             if (resourcesToAdd.length > 0) {
    //                 syncPayload.resources = { added : resourcesToAdd };
    //             }
    //         }
    //         if (action === 'remove') {
    //             const recordsToRemove = records.map(record => {
    //                 const rec = record as SyncDataRecord<ResourceModel>;
    //                 const recordData = rec.data;
    //                 if (`${recordData?.id}`.startsWith('_generated')) return null;
    //                 return { id : record.id };
    //             }).filter((item): item is { id: string | number } => item !== null);

    //             if (recordsToRemove && recordsToRemove.length > 0) {
    //                 syncPayload.resources = { removed : recordsToRemove };
    //             }
    //         }
    //         if (action === 'update') {
    //             const resourcesToUpdate = [];

    //             for (let i = 0; i < records.length; i++) {
    //                 const record = records[i] as SyncDataRecord<ResourceModel>;
    //                 const recordData = record.data;
    //                 if (!recordData) return;
    //                 if (`${recordData.id}`.startsWith('_generated')) return;

    //                 resourcesToUpdate.push({ ...recordData });
    //             }

    //             if (resourcesToUpdate.length > 0) {
    //                 syncPayload.resources = { updated : resourcesToUpdate };
    //             }
    //         }
    //     }

    //     if (storeId === 'events') {
    //         if (action === 'remove') {
    //             const recordsToRemove = records.map(record => {
    //                 const recordData = (record as SyncDataRecord<EventModel>).data;
    //                 if (`${recordData?.id}`.startsWith('_generated')) return null;
    //                 return { id : record.id };
    //             }).filter((item): item is { id: string | number } => item !== null);

    //             if (recordsToRemove && recordsToRemove.length > 0) {
    //                 syncPayload.events = { removed : recordsToRemove };
    //             }
    //         }
    //         if (action === 'update') {
    //             if (disableCreate) return;

    //             const eventsToAdd = [];
    //             const eventsToUpdate = [];
    //             const assignmentsToAdd = [];

    //             for (let i = 0; i < records.length; i++) {
    //                 const record = records[i] as SyncDataRecord<EventModel>;
    //                 const recordData = record.data;
    //                 if (!recordData) return;

    //                 if (`${recordData.id}`.startsWith('_generated')) {
    //                     const eventsIds = events.map((obj) => obj.id);
    //                     const eventExists = eventsIds.includes(recordData.id);
    //                     if (eventExists) return;

    //                     const { id, ...newEvent } = recordData;
    //                     const eventWithPhantom = { ...newEvent, $PhantomId : id };
    //                     eventsToAdd.push(eventWithPhantom);

    //                     // Get current resource for assignment
    //                     const resourceId = (schedulerRef?.current?.instance?.selectedRecords[0] as SyncDataRecord<ResourceModel>)?.data?.id;
    //                     if (resourceId) {
    //                         assignmentsToAdd.push({
    //                             eventId    : id, // Use phantom ID, backend will map it
    //                             resourceId : resourceId,
    //                             $PhantomId : `assignment_${id}_${resourceId}`
    //                         });
    //                     }
    //                 }
    //                 else {
    //                     eventsToUpdate.push({ ...recordData });
    //                 }
    //             }

    //             if (eventsToAdd.length > 0) {
    //                 syncPayload.events = { added : eventsToAdd };
    //             }
    //             if (eventsToUpdate.length > 0) {
    //                 syncPayload.events = { ...(syncPayload.events || {}), updated : eventsToUpdate };
    //             }
    //             if (assignmentsToAdd.length > 0) {
    //                 syncPayload.assignments = { added : assignmentsToAdd };
    //             }
    //         }
    //     }

    //     if (storeId === 'assignments') {
    //         if (action === 'add') {
    //             const assignmentIds = assignments.map((obj) => obj.id);
    //             const assignmentsToAdd = [];

    //             for (let i = 0; i < records.length; i++) {
    //                 const record = records[i] as SyncDataRecord<AssignmentModel>;
    //                 const recordData = record.data;
    //                 if (!recordData) return;
    //                 const assignmentExists = assignmentIds.includes(recordData.id);
    //                 if (assignmentExists) return;
    //                 if (disableCreate) return;

    //                 const { eventId, resourceId } = recordData as AssignmentModel;
    //                 if (`${eventId}`.startsWith('_generated') || `${resourceId}`.startsWith('_generated')) return;

    //                 assignmentsToAdd.push({ eventId, resourceId });
    //             }

    //             if (assignmentsToAdd.length > 0) {
    //                 syncPayload.assignments = { added : assignmentsToAdd };
    //             }
    //         }
    //         if (action === 'update') {
    //             const assignmentsToUpdate = [];

    //             for (let i = 0; i < records.length; i++) {
    //                 const record = records[i] as SyncDataRecord<AssignmentModel>;
    //                 const recordData = record.data;
    //                 if (!recordData) return;
    //                 if (`${recordData.id}`.startsWith('_generated')) return;

    //                 assignmentsToUpdate.push({
    //                     id         : recordData.id,
    //                     eventId    : recordData.eventId,
    //                     resourceId : recordData.resourceId
    //                 });
    //             }

    //             if (assignmentsToUpdate.length > 0) {
    //                 syncPayload.assignments = { updated : assignmentsToUpdate };
    //             }
    //         }
    //     }

    //     // Send sync payload if there are changes
    //     if (Object.keys(syncPayload).length > 1) { // More than just requestId
    //         try {
    //             await syncDataMutation(syncPayload).unwrap();

    //             // RTK Query will automatically invalidate and refetch data due to invalidatesTags
    //         }
    //         catch (error) {
    //             console.error('Failed to sync data:', error);
    //         }
    //     }
    // };

    // // Render status messages if data is not (yet) available
    // if (isUninitialized) {
    //     return <h2 style={{ margin : 'auto' }}>Not started.</h2>;
    // }
    // if (isLoading) {
    //     return <h2 style={{ margin : 'auto' }}>Loading...</h2>;
    // }
    // if (isError) {
    //     return (
    //         <h2 style={{ margin : 'auto' }}>
    //             There was an error loading the data.
    //         </h2>
    //     );
    // }

    return (
        <BryntumSchedulerPro
            ref={schedulerRef}
            // events={events}
            // assignments={assignments}
            // resources={resources}
            // onDataChange={syncData}
            // onBeforeDragCreate={onBeforeDragCreate}
            // onAfterDragCreate={onAfterDragCreate}
            {...schedulerproConfig}
        />
    );
}