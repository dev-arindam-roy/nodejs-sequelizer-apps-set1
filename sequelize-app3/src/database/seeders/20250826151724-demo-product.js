'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */

    await queryInterface.bulkInsert(
      'Products',
      [
        {
          name: 'Wireless Mouse',
          description: 'Ergonomic wireless mouse',
          price: 19.99,
          stock: 150,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Mechanical Keyboard',
          description: 'RGB mechanical keyboard',
          price: 79.99,
          stock: 50,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete('Products', null, {});
  },
};
