import { z } from 'zod';
import { AssignmentSchema, EventSchema, ResourceSchema } from './zodSchema';

export type EventSchemaType = z.infer<typeof EventSchema>;
export type ResourceSchemaType = z.infer<typeof ResourceSchema>;
export type AssignmentSchemaType = z.infer<typeof AssignmentSchema>;