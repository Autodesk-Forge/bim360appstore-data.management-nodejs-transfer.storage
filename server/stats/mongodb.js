/////////////////////////////////////////////////////////////////////
// Copyright (c) Autodesk, Inc. All rights reserved
// Written by Forge Partner Development
//
// Permission to use, copy, modify, and distribute this software in
// object code form for any purpose and without fee is hereby granted,
// provided that the above copyright notice appears in all copies and
// that both that copyright notice and the limited warranty and
// restricted rights notice below appear in all supporting
// documentation.
//
// AUTODESK PROVIDES THIS PROGRAM "AS IS" AND WITH ALL FAULTS.
// AUTODESK SPECIFICALLY DISCLAIMS ANY IMPLIED WARRANTY OF
// MERCHANTABILITY OR FITNESS FOR A PARTICULAR USE.  AUTODESK, INC.
// DOES NOT WARRANT THAT THE OPERATION OF THE PROGRAM WILL BE
// UNINTERRUPTED OR ERROR FREE.
/////////////////////////////////////////////////////////////////////

var mongodb = require('mongodb');

var mongoClient = module.exports = {
  client : mongodb.MongoClient,
  db : null,
  connect : function(sucess, error){
    mongoClient.client.connect(process.env.MONGO_STATS, { useNewUrlParser: true, useUnifiedTopology: true }, function(err, client){
      if (err)
        error(err);
      else{
        mongoClient.db = client.db(); // keep connection (db from connection string)
        sucess();
      }
    });
  }
};
