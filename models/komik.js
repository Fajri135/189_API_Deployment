module.exports = (sequelize, DataTypes) => {
    const Komik = sequelize.define("Komik", {
        id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
        },
        judul: {
        type: DataTypes.STRING,
        allowNull: false
        },
        sinopsis: {
        type: DataTypes.TEXT,
        allowNull: false
        },
        tahun_terbit: {
        type: DataTypes.INTEGER,
        allowNull: false
        },
        penulis_id: {
        type: DataTypes.INTEGER,
        allowNull: false
        }
    }, {
        tableName: "komik",
        timestamps: true
    });

    Komik.associate = (models) => {
        // Relasi balik ke Penulis (One-to-Many)
        Komik.belongsTo(models.Penulis, {
        foreignKey: "penulis_id",
        as: "penulis"
        });

        // Relasi balik ke Genre (Many-to-Many)
        Komik.belongsToMany(models.Genre, {
        through: "komik_genre",
        foreignKey: "komik_id",
        otherKey: "genre_id",
        as: "genre"
        });
    };

    return Komik;
};