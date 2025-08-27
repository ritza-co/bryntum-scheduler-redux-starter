import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';
import { Assignment, Event, Resource } from './models/index.js';
import { AssignmentSchemaType, EventSchemaType, ResourceSchemaType } from './types.js';
import { EventSequelizeModel } from './models/Event.js';
import { ResourceSequelizeModel } from './models/Resource.js';
import { AssignmentSequelizeModel } from './models/Assignment.js';

type LoadResponse = {
    requestId: string;
    success: boolean;
    assignments?: { rows: Partial<AssignmentSequelizeModel>[] };
    events?: { rows: Partial<EventSequelizeModel>[] };
    resources?: { rows: Partial<ResourceSequelizeModel>[] };
};

type Table = 'assignments' | 'events' | 'resources';

type SequelizeRecord = (Partial<EventSequelizeModel> | Partial<ResourceSequelizeModel> | Partial<AssignmentSequelizeModel>) & { $PhantomId?: string };

type Changes<T = SequelizeRecord> = {
    added?: T[];
    updated?: T[];
    removed?: T[];
};

const app = express();
const PORT = process.env.PORT || 1337;

app.use(cors({
    origin : 'http://localhost:5173'
}));

app.use(express.json());

const initializeDatabase = async() => {
    try {
        await sequelize.authenticate();
        console.log('Database connected successfully');
    }
    catch (error) {
        console.error('Unable to connect to database:', error);
    }
};

app.get('/api/load', async(req, res) => {
    try {
        const assignmentsPromise = Assignment.findAll({ raw : true });
        const eventsPromise = Event.findAll({ raw : true });
        const resourcesPromise = Resource.findAll({ raw : true });
        const [assignments, events, resources] = await Promise.all([
            assignmentsPromise,
            eventsPromise,
            resourcesPromise
        ]);

        // filter out null properties from each record
        const cleanRecord = (record: SequelizeRecord) => {
            const cleaned: Record<string, unknown> = {};
            for (const [key, value] of Object.entries(record || {})) {
                if (value !== null) {
                    // Parse exceptionDates JSON string to array for Bryntum
                    if (key === 'exceptionDates' && typeof value === 'string') {
                        try {
                            const parsed = JSON.parse(value);
                            cleaned[key] = Array.isArray(parsed) ? parsed : [];
                        }
                        catch {
                            cleaned[key] = [];
                        }
                    }
                    else if (key === 'resizable') {
                        cleaned[key] = value === 1 ? true : false;
                    }
                    else {
                        cleaned[key] = value;
                    }
                }
            }
            return cleaned;
        };

        const filteredAssignments = assignments.map(cleanRecord);
        const filteredEvents = events.map(cleanRecord);
        const filteredResources = resources.map(cleanRecord);

        res
            .json({
                success     : true,
                assignments : { rows : filteredAssignments },
                events      : { rows : filteredEvents },
                resources   : { rows : filteredResources }
            })
            .status(200);
    }
    catch (error) {
        console.error({ error });
        res.send({
            success : false,
            message :
      'There was an error loading the assignments, events, and resources data.'
        });
    }
});

app.post('/api/sync', async function(req, res) {
    const requestId: string = req.body.requestId;
    const assignments: Changes<AssignmentSchemaType> = req.body.assignments;
    const events: Changes<EventSchemaType> = req.body.events;
    const resources: Changes<ResourceSchemaType> = req.body.resources;

    const eventMapping: Record<string, number> = {};

    try {
        const response: LoadResponse = { requestId, success : true };

        if (resources) {
            const rows = await applyTableChanges('resources', resources);
            // if new data to update client
            if (rows) {
                response.resources = { rows };
            }
        }

        if (events) {
            const rows = await applyTableChanges('events', events);
            if (rows) {
                if (events?.added) {
                    rows.forEach((row) => {
                        if (row.id && row.$PhantomId) {
                            eventMapping[row.$PhantomId] = row.id;
                        }
                    });
                }
                response.events = { rows };
            }
        }

        if (assignments) {
            if (events && events?.added) {
                assignments.added?.forEach((assignment) => {
                    assignment.eventId = eventMapping[assignment.eventId];
                });
            }
            const rows = await applyTableChanges('assignments', assignments);
            if (rows) {
                response.assignments = { rows };
            }
        }

        res.send(response);
    }
    catch (error) {
        console.error({ error });
        res.send({
            requestId,
            success : false,
            message : 'There was an error syncing the data changes.'
        });
    }
});


app.listen(PORT, async() => {
    await initializeDatabase();
    console.log(`Server running on http://localhost:${PORT}`);
});

async function applyTableChanges(table: Table, changes: Changes<SequelizeRecord>) {
    let rows;
    if (changes.added) {
        rows = await createOperation(changes.added, table);
    }
    if (changes.updated) {
        await updateOperation(changes.updated, table);
    }
    if (changes.removed) {
        await deleteOperation(changes.removed, table);
    }
    // if got some new data to update client
    return rows;
}

function createOperation(added: SequelizeRecord[], table: Table) {
    return Promise.all(
        added.map(async(record) => {
            const { $PhantomId, ...data } = record;
            let id: number | undefined;

            // Convert exceptionDates from object/array to JSON string for database storage
            if ('exceptionDates' in data && typeof data.exceptionDates === 'object') {
                data.exceptionDates = JSON.stringify(data.exceptionDates);
            }

            // Insert record into the table.rows array
            if (table === 'assignments') {
                const assignment = await Assignment.create(data as AssignmentSchemaType);
                id = assignment.id;
            }
            if (table === 'events') {
                const event = await Event.create(data as EventSchemaType);
                id = event.id;
            }
            if (table === 'resources') {
                const resource = await Resource.create(data as ResourceSchemaType);
                id = resource.id;
            }
            // report to the client that we changed the record identifier
            return { $PhantomId, id };
        })
    );
}

function updateOperation(updated: SequelizeRecord[], table: Table) {
    return Promise.all(
        updated.map(async({ id, ...data }) => {
            // Convert exceptionDates from object/array to JSON string for database storage
            if ('exceptionDates' in data && typeof data.exceptionDates === 'object') {
                data.exceptionDates = JSON.stringify(data.exceptionDates);
            }

            if (table === 'assignments') {
                await Assignment.update(data as AssignmentSchemaType, { where : { id } });
            }
            if (table === 'events') {
                await Event.update(data as EventSchemaType, { where : { id } });
            }
            if (table === 'resources') {
                await Resource.update(data as ResourceSchemaType, { where : { id } });
            }
        })
    );
}

function deleteOperation(deleted: SequelizeRecord[], table: Table) {
    return Promise.all(
        deleted.map(async({ id }) => {
            if (table === 'assignments') {
                await Assignment.destroy({
                    where : {
                        id : id
                    }
                });
            }
            if (table === 'events') {
                await Event.destroy({
                    where : {
                        id : id
                    }
                });
            }
            if (table === 'resources') {
                await Resource.destroy({
                    where : {
                        id : id
                    }
                });
            }
        })
    );
}
