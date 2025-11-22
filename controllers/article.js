const Article = require('../models/Article');
const fs = require('fs');
const path = require('path');
const ArticleHelper = require('../helpers/article');

const save = async (req, res) => {

    let params = req.body;

    try
    {
        //Validamos datos usando helper
        const { valid, errors } = ArticleHelper.validateArticle(params);
        if (!valid) {
            return res.status(400).json({ status: 'error', message: 'Los datos no son válidos', errors });
        }

        // Creamos el objeto a guardar
        const article = new Article(params);
        //si le paso params en el constuctor ya no hace falta esto
        // article.title = params.title;
        // article.content = params.content;
        
        //Guardamos el artículo
        const savedArticle = await article.save();

        return res.status(201).json({        
            status: 'success',
            message: 'Artículo guardado',
            article: savedArticle
        });
    }
    catch(err)
    {
        return res.status(400).json({    
            message: 'Error al guardar el artículo ' + err,
            params: params
        });
    }
};

const list = async (req, res) => {

    try
    {
        const topParam = req.query.top;

        // Construir la consulta y aplicar limit si se proporcionó top
        let query = Article.find({}).sort({ date: -1 }); // ordenar por fecha descendente

        if (topParam !== undefined) {
            const top = parseInt(topParam, 10);
            if (isNaN(top) || top <= 0) {
                return res.status(400).json({ message: 'Parámetro "top" inválido' });
            }
            query = query.limit(top);
        }

        const searchedList = await query.exec();

        return res.status(200).json({        
            status: 'success',
            count: searchedList.length,
            articles: searchedList
        });
    }
    catch(err)
    {
        return res.status(400).json({    
            message: 'Error al listar artículos ' + err
        });
    }
};

const get = async (req, res) => {

    try
    {
        const idArt = req.params.id;

        // Realizar la búsqueda y obtener el documento (await)
        const article = await Article.findById(idArt).exec();

        if (!article) {
            return res.status(404).json({
                status: 'error',
                message: 'Artículo no encontrado'
            });
        }

        return res.status(200).json({        
            status: 'success',
            article: article
        });
    }
    catch(err)
    {
        return res.status(400).json({    
            message: 'Error al obtener artículo ' + (err.message || err)
        });
    }
};

const eraser = async (req, res) => {

    try
    {
        const idArt = req.params.id;

        // Realizar la búsqueda y obtener el documento (await)
        const article = await Article.findByIdAndDelete(idArt).exec();
        //const article = await Article.findOneAndDelete({_id: idArt}).exec();

        if (!article) {
            return res.status(404).json({
                status: 'error',
                message: 'Artículo no encontrado'
            });
        }

        return res.status(204).json({
        });
    }
    catch(err)
    {
        return res.status(400).json({    
            message: 'Error al eliminar artículo ' + (err.message || err)
        });
    }
};

const update = async (req, res) => {

    let params = req.body;
    try
    {
        const idArt = req.params.id;

        //Validamos datos usando helper
        const { valid, errors } = ArticleHelper.validateArticle(params);
        if (!valid) {
            return res.status(400).json({ status: 'error', message: 'Los datos no son válidos', errors });
        }

        // Realizar la búsqueda y obtener el documento (await)
        const article = await Article.findByIdAndUpdate(idArt).exec();
        article.title = params.title;
        article.content = params.content;
        const updatedArticule = await article.save();
        
        if (!article) {
            return res.status(404).json({
                status: 'error',
                message: 'Artículo no encontrado'
            });
        }

        return res.status(200).json({        
            status: 'success',
            message: 'Artículo actualizado',
            article: updatedArticule
        });
    }
    catch(err)
    {
        return res.status(400).json({    
            message: 'Error al actualizar artículo ' + (err.message || err)
        });
    }
};

const upload = async (req, res) => {

    let params = req.body;
    try
    {
        
        //Configurar multer en la ruta para subir el fichero
        //Recoger el fichero de imagen subido
        if (!req.file)
        {
            return res.status(400).json({    
                message: 'No se ha subido ninguna imagen'
            });
        }

        //Nombre del archivo
        
        //Extension del archivo
        let Extension = req.file.originalname.split('.').pop();
        
        //Comprobar extensión del archivo
        
        if (Extension != 'png' && Extension != 'jpg' && Extension != 'jpeg' && Extension != 'gif')
        {
            //Borrar el archivo subido
            const fs = require('fs');
            fs.unlink(req.file.path, (err) => {
                if (err) {
                    console.error('Error al borrar archivo con extensión no válida: ', err);
                }      
            });
            return res.status(400).json({    
                message: 'La extensión del archivo no es válida'
            });
        }
        
        //Si todo es válido, guardar imagen en el artículo
        
        const idArt = req.params.id;
        
        const article = await Article.findByIdAndUpdate(idArt).exec();
        article.image = req.file.filename;
        const updatedArticule = await article.save();

        return res.status(200).json({        
            status: 'success',
            message: 'Imagen subida correctamente',
            article: updatedArticule,
            file: req.file
        });
    }
    catch(err)
    {
        return res.status(400).json({    
            message: 'Error al subir imagen ' + (err.message || err)
        });
    }
};

const image = async (req, res) => {
    try
    {
        const idArt = req.params.id;

        // Realizar la búsqueda y obtener el documento (await)
        const article = await Article.findById(idArt).exec();

        if (!article) {
            return res.status(404).json({
                status: 'error',
                message: 'Artículo no encontrado'
            });
        }

        const pathFile = './images/articles/' + article.image;
        fs.access(pathFile, fs.constants.F_OK, (err) => {
        if (err) {
            return res.status(404).json({
                status: 'error',
                message: 'La imagen no existe'
            });
        } else {
            return res.sendFile(path.resolve(pathFile));
        }
    });
    }
    catch(err)
    {
        return res.status(400).json({    
            message: 'Error al obtener artículo ' + (err.message || err)
        });
    }
};

const filter = async (req, res) => {

    try
    {
        let search = req.params.search;

        // Construir la consulta y aplicar limit si se proporcionó top
        let query = Article
        .find({"$or": [
            {"title": { "$regex": search, "$options": "i" }},
            {"content": { "$regex": search, "$options": "i" }}
        ]})
        .sort({ date: -1 }); // ordenar por fecha descendente

        const searchedList = await query.exec();

        return res.status(200).json({        
            status: 'success',
            count: searchedList.length,
            articles: searchedList
        });
    }
    catch(err)
    {
        return res.status(400).json({    
            message: 'Error al fitrar artículos ' + err
        });
    }
};

module.exports = {
    save,
    list,
    get,
    eraser,
    update,
    upload,
    image,
    filter
};