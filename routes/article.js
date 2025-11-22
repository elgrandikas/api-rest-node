const express = require('express');
const multer = require('multer');

const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './images/articles/');
    },
    filename: function (req, file, cb) {        
        cb(null, req.params.id + '.' + file.originalname.split('.').pop());
    }
}); 

const uploadArticleImage = multer({storage: storage});

//Rutas de prueba
const ArticleController = require('../controllers/Article');

router.post('/', ArticleController.save);
router.get('/', ArticleController.list);
router.get('/:id', ArticleController.get);
router.delete('/:id', ArticleController.eraser);
router.put('/:id', ArticleController.update);
router.put('/:id/upload', [uploadArticleImage.single("image")], ArticleController.upload);
router.get('/:id/image', ArticleController.image);
router.get('/filter/:search', ArticleController.filter);

module.exports = router;