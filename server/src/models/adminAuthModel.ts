import { Document, model, Schema } from "mongoose"

export interface adminAuth extends Document {
    adminImage?: string,
    adminName?: string,
    adminEmail: string,
    isAdminEmailVerified: boolean,
    adminPassword: string,
    adminToken?: string,
    refreshToken?: string,
    refreshTokenExpiry?: Date
}
let adminAuthSchema = new Schema<adminAuth>({
    adminImage: {
        type: String,
        required: false
    },
    adminName: {
        type: String,
        required: false
    },
    adminEmail: {
        type: String,
        required: true
    },
    isAdminEmailVerified: {
        type: Boolean,
        required: true,
        default: true
    },
    adminPassword: {
        type: String,
        required: true
    },
    adminToken: {
        type: String
    },
    refreshToken: {
        type: String
    },
    refreshTokenExpiry: {
        type: Date
    }
})

let adminAuthModel = model<adminAuth>("adminAuth", adminAuthSchema)
export default adminAuthModel   
