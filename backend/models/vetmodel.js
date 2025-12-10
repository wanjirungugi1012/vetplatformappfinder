export const VetModel = {
    getAll: async (pool) => {
      const result = await pool.request().query(`
        SELECT * FROM Vets ORDER BY id DESC
      `);
      return result.recordset;
    },
  
    create: async (pool, vet) => {
      const { fullName, specialty, location, phone, photo } = vet;
  
      await pool.request()
        .input("fullName", fullName)
        .input("specialty", specialty)
        .input("location", location)
        .input("phone", phone)
        .input("photo", photo)
        .query(`
          INSERT INTO Vets (fullName, specialty, location, phone, photo)
          VALUES (@fullName, @specialty, @location, @phone, @photo)
        `);
    }
  };
  