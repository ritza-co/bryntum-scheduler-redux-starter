import type { AssignmentModel, EventModel, ResourceModel } from '@bryntum/scheduler';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const dataApi = createApi({
    reducerPath : 'dataApi',
    baseQuery   : fetchBaseQuery({ baseUrl : 'http://localhost:1337/api' }),
    tagTypes    : ['Data'],
    endpoints   : build => ({
        getData : build.query({
            query             : () => 'load',
            providesTags      : ['Data'],
            transformResponse : response => {
                return {
                    resources   : response.resources?.rows?.map((resource: ResourceModel) => ({ ...resource })) || [],
                    events      : response.events?.rows?.map((event: EventModel) => ({ ...event })) || [],
                    assignments : response.assignments?.rows?.map((assignment: AssignmentModel) => ({ ...assignment })) || []
                };
            }
        }),
        syncData : build.mutation({
            query : (changes) => ({
                url    : 'sync',
                method : 'POST',
                body   : changes
            }),
            invalidatesTags : ['Data']
        })
    })
});

export const { useGetDataQuery, useSyncDataMutation } = dataApi;