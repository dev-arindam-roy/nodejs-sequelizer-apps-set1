- npm init -y
- npm install sequelize mysql2 dotenv
- npm install express
- npm install --save-dev sequelize-cli
- npm install @faker-js/faker
- npm install --save-dev nodemon

- npx sequelize-cli init 
- npx sequelize-cli migration:generate --name create-user
- npx sequelize-cli migration:generate --name create-user --models-path src/models
- npx sequelize-cli db:migrate

- npx sequelize-cli model:generate --name User --attributes name:string,email:string
- npx sequelize-cli seed:generate --name demo-user

- npx sequelize-cli db:create
- npx sequelize-cli db:migrate

- npx sequelize-cli db:seed --seed 20250826120000-demo-user.js
- npx sequelize-cli db:seed:undo --seed 20250826120000-demo-user.js

- npm install joi


- npx sequelize-cli init 
- npx sequelize-cli model:generate --name User --attributes name:string
- npx sequelize-cli migration:generate --name create-user
- npx sequelize-cli seed:generate --name demo-user

npx sequelize-cli db:create
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
