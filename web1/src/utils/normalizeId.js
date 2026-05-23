function normalizeId(id) {

    const normalized = parseInt(id);

    if (isNaN(normalized)) {
        return null;
    }

    return normalized;
}

module.exports = normalizeId;