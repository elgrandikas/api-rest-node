const validator = require('validator');

function validateArticle(params) {
  const errors = [];

  if (!params || typeof params !== 'object') {
    errors.push('No se recibieron parámetros');
    return { valid: false, errors };
  }

  // Aseguramos strings para validator
  const title = params.title || '';
  const content = params.content || '';

  if (validator.isEmpty(title)) {
    errors.push('El título es obligatorio');
  }

  if (validator.isEmpty(content)) {
    errors.push('El contenido es obligatorio');
  }

  return { valid: errors.length === 0, errors };
}

module.exports = {
  validateArticle
};
