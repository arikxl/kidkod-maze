// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`1000100001010101010101010101010101010501010101010101020202020202010101050101010101010101010101010202010101010101010101010101010101020201010101020202020202020101010102010101020201010101020202010101020401010201010101010101010202020202010102010101010101010101010101010101020101010101010101010101010101010202010101020201010101010101010101020201020202020202020201010101010102020201010101010102010101010101010101010101010101020101010101010101010101010101010201010102020202020202020201010102010103010101010101010102020202020201`, img`
. . . . . . . . . . . . . . . . 
. . . . . . 2 2 2 2 2 2 . . . . 
. . . . . . . . . . . . 2 2 . . 
. . . . . . . . . . . . . 2 2 . 
. . . 2 2 2 2 2 2 2 . . . . 2 . 
. . 2 2 . . . . 2 2 2 . . . 2 . 
. . 2 . . . . . . . . 2 2 2 2 2 
. . 2 . . . . . . . . . . . . . 
. . 2 . . . . . . . . . . . . . 
. . 2 2 . . . 2 2 . . . . . . . 
. . . 2 2 . 2 2 2 2 2 2 2 2 . . 
. . . . 2 2 2 . . . . . . 2 . . 
. . . . . . . . . . . . . 2 . . 
. . . . . . . . . . . . . 2 . . 
. 2 2 2 2 2 2 2 2 2 . . . 2 . . 
. . . . . . . . . 2 2 2 2 2 2 . 
`, [myTiles.transparency16,sprites.castle.tileDarkGrass2,sprites.swamp.swampTile0,sprites.castle.tileGrass2,sprites.swamp.swampTile13,sprites.dungeon.greenOuterWest2], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
