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
      'Users',
      [
        {
          name: 'User1',
          email: 'user1@yopmail.com',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'User2',
          email: 'user2@yopmail.com',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'User3',
          email: 'user3@yopmail.com',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'User4',
          email: 'user4@yopmail.com',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'User5',
          email: 'user5@yopmail.com',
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

    await queryInterface.bulkDelete('Users', null, {});
  },
};
