const { Schema, model } = require('mongoose');

const articleSchema = new Schema({
    title: {
        type: String, 
        required: true
    },
    content: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    image : {
        type: String,
        default: 'default.png'
    }

});

module.exports = model('Article', articleSchema);
//por defecto coge la colección articles (en minúsculas y plural)
