async function update(req, res) {
  const { id } = req.params;
  const {
    judul,
    sinopsis,
    tahun_terbit,
    penulis_id,
    genre_ids
  } = req.body;

  const komik = await Komik.findByPk(id);
  if (!komik) {
    return res.status(404).json({
      message: "Komik tidak ditemukan."
    });
  }

  await komik.update({
    judul,
    sinopsis,
    tahun_terbit,
    penulis_id
  });

  if (genre_ids) {
    const genres = await Genre.findAll({
      where: { id: genre_ids }
    });
    await komik.setGenre(genres);
  }

  const result = await Komik.findByPk(id, {
    include: [
      { model: Penulis, as: "penulis" },
      { model: Genre, as: "genre", through: { attributes: [] } }
    ]
  });

  return res.status(200).json({
    message: "Komik berhasil diperbarui",
    data: result
  });
}

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const komik = await Komik.findByPk(id);
    if (!komik) {
      return res.status(404).json({
        message: "Komik tidak ditemukan."
      });
    }
    await komik.destroy();
    return res.status(200).json({
      message: "Komik berhasil dihapus."
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getAll,
  update,
  remove
};