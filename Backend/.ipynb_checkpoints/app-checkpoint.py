#!/usr/bin/env python
# coding: utf-8

# In[5]:


import cv2
from ultralytics import YOLO
from flask import Flask , Response

cam = cv2.VideoCapture(0)
app = Flask(__name__)
model = YOLO("yolov8n.pt")
if not cam.isOpened():
    print("Error - Camera is not Open")
def frame_generation():
    while True:
        ret , frame = cam.read()
        if not ret:
            print("Error - Frame not captured")
        results = model(frame)
        for r in results:
            for box in r.boxes:
                x1 , y1 , x2 , y2 = map(int , box.xyxy[0])

                cv2.rectangle(frame , (x1,y1), (x2,y2), (0,255,0),2)
        ret , convertedFrame = cv2.imencode('.jpg',frame)
        frame = convertedFrame.tobytes();
        yield(b'--frame\r\n'
              b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n'               
             )

        # if cv2.waitKey(1) & 0xFF == ord('s'):
        #     break

@app.route('/video')
def liveVideo():
    return Response(frame_generation() , mimetype="multipart/x-mixed-replace ; boundary=frame")
if __name__ == "__main__":
    app.run(host = "0.0.0.0" , port = 5000)


cam.release()
cv2.destroyAllWindows()




# In[ ]:





# In[ ]:




