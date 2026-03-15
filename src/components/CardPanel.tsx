"use client"
import { useReducer } from "react"
import Card from "./Card"

// 1. Reducer สำหรับจัดการ State ชนิด Map
function compareReducer(state: Map<string, number>, action: any) {
  switch (action.type) {
    case "rate":
      // สร้าง Map ใหม่ และ set ค่าพิกัด name และ rating ลงไป
      return new Map(state).set(action.name, action.rating)

    case "remove":
      // สร้าง Map ใหม่ และ delete สถานที่นั้นออก
      const newState = new Map(state)
      newState.delete(action.name)
      return newState

    default:
      return state
  }
}

export default function CardPanel() {
  // 2. ให้ Map เริ่มต้นเป็นค่าว่าง เพื่อที่ลิสต์ด้านล่างจะได้ว่างในตอนแรก 
  // (จะเพิ่มเข้าไปก็ต่อเมื่อมีการคลิกให้ Rating เท่านั้น)
  const [ratingMap, dispatch] = useReducer(compareReducer, new Map<string, number>())

  // แยก Array ของสถานที่ไว้สำหรับลูปแสดง Card เพื่อที่ Card จะได้ไม่หายไปเมื่อลบ Rating
  const venueList = [
    { name: "The Bloom Pavilion", image: "/img/bloom.jpg" },
    { name: "Spark Space", image: "/img/sparkspace.jpg" },
    { name: "The Grand Table", image: "/img/grandtable.jpg" }
  ]

  return (
    <div style={{ margin: "20px" }}>

      {/* cards */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px"
        }}
      >
        {venueList.map((venue) => (
          <div key={venue.name}>
            
            <Card
              venueName={venue.name}
              imgSrc={venue.image}
              rating={ratingMap.get(venue.name) || 0}
              onRate={(venueName: string, star: number) => {
                dispatch({
                  type: "rate",
                  name: venueName,
                  rating: star
                })
              }}
            />

            {/* ส่วน Rating radio สำหรับให้ Test Script ค้นหาและจำลองการคลิกได้ */}
            <div data-testid={`${venue.name} Rating`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <input
                  key={star}
                  type="radio"
                  id={`${venue.name}-${star}`}
                  name={`${venue.name} Rating`}
                  aria-label={`${star} Stars`}
                  checked={ratingMap.get(venue.name) === star}
                  onChange={() => {
                    dispatch({
                      type: "rate",
                      name: venue.name,
                      rating: star
                    })
                  }}
                />
              ))}
            </div>

          </div>
        ))}
      </div>

      {/* list below */}
      <div style={{ marginTop: "20px", fontSize: "20px", fontWeight: "bold" }}>
        Venue List with Ratings : {ratingMap.size}
      </div>

      {/* 3. ลูปเอาเฉพาะรายการที่มีใน Map (ถูก rate แล้ว) มาแสดง */}
      {Array.from(ratingMap.entries()).map(([name, rating]) => (
        <div
          key={name}
          data-testid={name} /* <-- ตรงนี้จำเป็นมาก เพราะ Test Script ดึงข้อมูลจากชื่อสถานที่เลย */
          style={{ cursor: "pointer" }}
          onClick={() => {
            dispatch({
              type: "remove",
              name: name
            })
          }}
        >
          {name} : {rating}
        </div>
      ))}

    </div>
  )
}