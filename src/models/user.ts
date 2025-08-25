import mongoose from "mongoose";
import validator from 'validator';

const userSchema = new mongoose.Schema({
    username: {
        type: 'string',
        validate: {
            validator: function(v: string): boolean { return validator.isEmail(v)
            },
            message: (props): string => `${props.value} is not a valid username!`
        },
        unique: true
    },
    password: {
        type: 'string',
        validate: {
            validator: function(v: string): boolean { return validator.isStrongPassword(v);
            },
            message: (): string => `Password should be a strong password`
        }
    }
})

export const User = mongoose.model('User', userSchema);
