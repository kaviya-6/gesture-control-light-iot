import cv2
import mediapipe as mp
import serial
import time
import requests

# ====== CONFIG ======
SERIAL_PORT = 'COM11'      # <-- change if needed
BAUDRATE = 115200
SEND_DEBOUNCE = 0.5        # seconds between sends when value changes
# =====================

# ====== THINGSPEAK CONFIG ======
THINGSPEAK_API_KEY = 'E8IX4ZO8GQWV64B2'
THINGSPEAK_URL = 'https://api.thingspeak.com/update'
THINGSPEAK_MIN_INTERVAL = 15.0   # seconds (ThingSpeak limit)
_last_thingspeak_time = 0
# ===============================

# Open serial port
try:
    ser = serial.Serial(SERIAL_PORT, BAUDRATE, timeout=1)
    time.sleep(2)  # wait for ESP32 to reset
except Exception as e:
    print("Error opening serial port:", e)
    ser = None

mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils
hands = mp_hands.Hands(static_image_mode=False,
                       max_num_hands=1,
                       min_detection_confidence=0.6,
                       min_tracking_confidence=0.5)

cap = cv2.VideoCapture(0)
last_sent = -1
last_send_time = 0

def count_fingers(hand_landmarks, handedness_label):
    tips_ids = [4, 8, 12, 16, 20]
    count = 0
    lm = hand_landmarks.landmark

    # Thumb check
    try:
        if handedness_label == "Right":
            if lm[4].x < lm[3].x:
                count += 1
        else:
            if lm[4].x > lm[3].x:
                count += 1
    except:
        pass

    # Other fingers
    fingers_pairs = [(8, 6), (12, 10), (16, 14), (20, 18)]
    for tip, pip in fingers_pairs:
        try:
            if lm[tip].y < lm[pip].y:
                count += 1
        except:
            pass

    return count

def send_serial(n):
    global ser
    if ser and ser.is_open:
        msg = f"{n}\n"
        ser.write(msg.encode())
        ser.flush()
        print("Sent to ESP32:", n)
    else:
        print("Serial not available. Would send:", n)

def send_to_thingspeak(count):
    global _last_thingspeak_time
    now = time.time()
    if now - _last_thingspeak_time < THINGSPEAK_MIN_INTERVAL:
        return False
    payload = {'api_key': THINGSPEAK_API_KEY, 'field1': count}
    try:
        r = requests.get(THINGSPEAK_URL, params=payload, timeout=5)
        _last_thingspeak_time = now
        print("ThingSpeak response:", r.text)
        return True
    except Exception as e:
        print("ThingSpeak send error:", e)
        return False

while True:
    ret, frame = cap.read()
    if not ret:
        print("Camera not available")
        break

    frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    results = hands.process(frame_rgb)

    finger_count = 0
    hand_label = None

    if results.multi_hand_landmarks:
        for idx, hand_landmarks in enumerate(results.multi_hand_landmarks):
            if results.multi_handedness and len(results.multi_handedness) > idx:
                hand_label = results.multi_handedness[idx].classification[0].label
            else:
                hand_label = "Right"
            finger_count = count_fingers(hand_landmarks, hand_label)
            mp_drawing.draw_landmarks(frame, hand_landmarks, mp_hands.HAND_CONNECTIONS)
            break  # only first hand

    cv2.putText(frame, f"Fingers: {finger_count}", (20, 40),
                cv2.FONT_HERSHEY_SIMPLEX, 1.0, (0, 255, 0), 2)

    cv2.imshow("Finger Count -> ESP32 + ThingSpeak", frame)

    # =======================
    # CLAMP FINGER COUNT HERE
    # =======================
    to_send = finger_count
    if to_send < 0:
        to_send = 0
    if to_send > 4:
        to_send = 4

    now = time.time()
    if to_send != last_sent and (now - last_send_time) > SEND_DEBOUNCE:
        send_serial(to_send)
        send_to_thingspeak(to_send)
        last_sent = to_send
        last_send_time = now

    key = cv2.waitKey(1) & 0xFF
    if key == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
if ser and ser.is_open:
    ser.close()
