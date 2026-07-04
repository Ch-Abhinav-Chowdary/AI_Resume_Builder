const mongoose = require('mongoose');


const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Technical question must be required"]
    },

    intention: {
        type: String,
        required: [true, "Intention must be provided"]
    },

    answer: {
        type: String,
        required: [true, "Answer must be provided"]
    }
},{
    _id: false,
    versionKey: false
})




const behaviouralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Technical question must be required"]
    },

    intention: {
        type: String,
        required: [true, "Intention must be provided"]
    },

    answer: {
        type: String,
        required: [true, "Answer must be provided"]
    }
}, {
    _id: false,
    versionKey: false
})


const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, "Skill is required"]
    }, 

    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "Severity must be provided"],
    }
}, {
    _id: false,
    versionKey: false
})


const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, "Day must be provided"]
    },

    focus: {
        type: String,
        required: [true, "Focus must be provided"]
    },

    task: [{
        type: String,
        required: [true, "Task must be provided"]
    }]
}, {
    _id: false,
    versionKey: false
})


const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [true, "Job decription must be required"]
    },

    resume: {
        type: String,
    },
    selfDescription: {
        type: String
    },

    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },

    technicalQuestions: [technicalQuestionSchema],
    behaviouralQuestions: [behaviouralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema]
}, {
    timestamps: true
})


const interviewReportModel = mongoose.model('InterviewReport', interviewReportSchema);

module.exports = interviewReportModel;