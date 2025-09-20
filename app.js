//. app.js
var express = require( 'express' ),
    app = express();

app.use( express.Router() );
app.set( 'trust proxy', true );

app.get( '/', function( req, res ){
  res.contentType( 'text/plain; charset=utf-8' );

  var ip = req.ip;   //. IPv6?

  /*
  var tmp = ip.split( ':' );
  if( tmp.length > 1 ){
    ip = tmp[tmp.length-1];
  }
   */

  res.write( ip );

  res.end();
});

var port = process.env.PORT || 8080;
app.listen( port );
console.log( "server starting on " + port + " ..." );

module.exports = app;
