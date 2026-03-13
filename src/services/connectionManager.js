// const connections = new Map(); 
// // channel -> Set of response streams

// function addConnection(channel, res) {
//   if (!connections.has(channel)) {
//     connections.set(channel, new Set());
//   }
//   connections.get(channel).add(res);
// }

// function removeConnection(res) {
//   for (const [channel, clients] of connections.entries()) {
//     for (const client of clients) {
//       if (client === res) {
//         clients.delete(client);
//       }
//     }
//   }
// }

// function broadcast(channel, event) {
//   if (!connections.has(channel)) return;

//   for (const res of connections.get(channel)) {
//     res.write(event);
//   }
// }

// function activeConnectionsCount() {
//   let count = 0;
//   for (const clients of connections.values()) {
//     count += clients.size;
//   }
//   return count;
// }

// module.exports = {
//   addConnection,
//   removeConnection,
//   broadcast,
//   activeConnectionsCount
// };
const connections = new Map(); 
// channel -> Set of response streams

function addConnection(channel, res) {
  if (!connections.has(channel)) {
    connections.set(channel, new Set());
  }
  connections.get(channel).add(res);
}

function removeConnection(res) {
  for (const [channel, clients] of connections.entries()) {
    for (const client of clients) {
      if (client === res) {
        clients.delete(client);
      }
    }
  }
}

function broadcast(channel, event) {
  if (!connections.has(channel)) return;

  for (const res of connections.get(channel)) {
    res.write(event);
  }
}

function activeConnectionsCount() {
  let count = 0;
  for (const clients of connections.values()) {
    count += clients.size;
  }
  return count;
}

module.exports = {
  addConnection,
  removeConnection,
  broadcast,
  activeConnectionsCount
};