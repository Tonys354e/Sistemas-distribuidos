const getUsers = (req, res) => {

  const names = [
    "dany",
    "antony",
    "Lia",
    "franco",
    "piero",
    "alvar"
  ];

  const users = names.map((element, index) => (
    {
      id: index + 1,
      name: element
    }
  ));

  res.json(users);
};

module.exports = {
  getUsers
};