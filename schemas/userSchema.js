import {z} from 'zod'

export const createUserSchema=z.object({
    name:z.string().min(1,'Name is required'),
    email:z.string().email('Email must be vaild'),
    password:z.string().min(8,'Password must be at leas 8 characters')


    //  .regex(/[A-Z]/, 'Must include at least one uppercase letter')
    // .regex(/[a-z]/, 'Must include at least one lowercase letter')
    // .regex(/[0-9]/, 'Must include at least one number')
    // .regex(/[^A-Za-z0-9]/, 'Must include at least one special character')
    
})