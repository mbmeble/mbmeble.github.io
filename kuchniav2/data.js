var APP_DATA = {
  "scenes": [
    {
      "id": "0-vr2a",
      "name": "vr2a",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.324493018349564,
          "pitch": 0.25718744101079594,
          "rotation": 0.7853981633974483,
          "target": "1-v2b"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-v2b",
      "name": "v2b",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.3802194087939199,
          "pitch": 0.31802721600660533,
          "rotation": 3.141592653589793,
          "target": "0-vr2a"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "kuchniav2",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
