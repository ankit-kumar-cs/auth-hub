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
    },
    name: {
        type: 'string',
        validate: {
            validator: function(v: string): boolean {
                return v.length >= 3 && v.length < 30;
            },
            message: (): string => `Length of the name should be greater than two and less than 30`
        }
    },
    photo: {
        type: 'string'
    },
    googleId: {
        type: 'string'
    },
    emailVerified: {
        type: 'boolean',
        default: false
    }
}, { timestamps: true })

export const User = mongoose.model('User', userSchema);
