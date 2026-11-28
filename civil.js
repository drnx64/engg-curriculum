window.CURRICULUM_PROGRAMS = window.CURRICULUM_PROGRAMS ?? {};
window.CURRICULUM_PROGRAMS.civil = {
  code: "CE",
  label: "Civil Engineering",
  name: "Bachelor of Science in Civil Engineering",
  shortName: "BSCE",
  storageKey: "bsce_grades_v1",
  years: [
    { "title": "1st Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"MATH 111","title":"Differential Calculus","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"CHEM LEC 111","title":"Chemistry for Engineers (Lecture)","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"CHEM LAB 111","title":"Chemistry for Engineers (Laboratory)","lectureHours":0,"laboratoryHours":3,"units":1},
        {"code":"DRAW 111","title":"Engineering Drawing and Plans","lectureHours":0,"laboratoryHours":3,"units":1},
        {"code":"CE 111","title":"Civil Engineering Orientation","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"GE 101","title":"Understanding the Self / Pag-unawa sa Sarili","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 102","title":"The Contemporary World / Ang Kasalukuyang Daigdig","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 110","title":"Gender and Society","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 109","title":"PATHFIT 1","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"NSTP 101","title":"ROTC / CWTS / LTS","lectureHours":3,"laboratoryHours":0,"units":3}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"MATH 122","title":"Integral Calculus","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 111"],"requirement":"MATH 111"},
        {"code":"PHYS 121","title":"Physics for Engineers","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["MATH 111"],"requirement":"MATH 111"},
        {"code":"COMP 121","title":"Computer Fundamentals and Programming","lectureHours":0,"laboratoryHours":6,"units":2},
        {"code":"GE 103","title":"Arts Appreciation / Pagpapahalaga sa Sining","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 104","title":"Mathematics in the Modern World / Matematika sa Makabagong Daigdig","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 105","title":"Living in the IT Era","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 110","title":"PATHFIT 2","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"NSTP 102","title":"ROTC / CWTS / LTS","lectureHours":3,"laboratoryHours":0,"units":3}
      ] }
    ] },
    { "title": "2nd Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"MATH 213","title":"Differential Equations","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 122"],"requirement":"MATH 122"},
        {"code":"MECH 211","title":"Statics of Rigid Bodies","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 122","PHYS 121"],"requirement":"MATH 122, PHYS 121"},
        {"code":"SURV 211","title":"Fundamentals of Surveying","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["DRAW 111"],"requirement":"DRAW 111"},
        {"code":"ECON 211","title":"Engineering Economics","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"MNGT 211","title":"Engineering Management","lectureHours":2,"laboratoryHours":0,"units":2,"requirement":"2nd year standing"},
        {"code":"CAD 211","title":"Computer-Aided Drafting","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["DRAW 111"],"requirement":"DRAW 111"},
        {"code":"GE 106","title":"Purposive Communication / Malayuning Komunikasyon","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 107","title":"Ethics / Etika","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 111","title":"PATHFIT 3","lectureHours":2,"laboratoryHours":0,"units":2}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"MATH 224","title":"Engineering Data Analysis","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 122"],"requirement":"MATH 122"},
        {"code":"MECH 222","title":"Dynamics of Rigid Bodies","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["MECH 211"],"requirement":"MECH 211"},
        {"code":"CE 221","title":"Mechanics of Deformable Bodies","lectureHours":4,"laboratoryHours":0,"units":4,"prerequisites":["CHEM LEC 111","MECH 211"],"requirement":"CHEM LEC 111 / MECH 211"},
        {"code":"CE 223","title":"Construction Materials and Testing","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["CE 221"],"requirement":"CO-REQ CE 221"},
        {"code":"CE 222","title":"Geology for Engineers","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"GE 108","title":"Science, Technology and Society","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 109","title":"Readings in Philippine History","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GEM 101","title":"Life and Works of Rizal","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 112","title":"PATHFIT 4","lectureHours":2,"laboratoryHours":0,"units":2}
      ] }
    ] },
    { "title": "3rd Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"TECHNO 101","title":"Technopreneurship","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"3rd year standing"},
        {"code":"CE 311","title":"Structural Theory","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["CE 221"],"requirement":"CE 221"},
        {"code":"CE 312","title":"Highway and Railroad Engineering","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["SURV 211"],"requirement":"SURV 211"},
        {"code":"CE 313","title":"Engineering Utilities 1","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["PHYS 121"],"requirement":"PHYS 121"},
        {"code":"CE 314","title":"Engineering Utilities 2","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["PHYS 121"],"requirement":"PHYS 121"},
        {"code":"CE 315","title":"Numerical Solutions to CE Problems","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["MATH 213"],"requirement":"MATH 213"},
        {"code":"GEE 108","title":"Environmental Science","lectureHours":3,"laboratoryHours":0,"units":3}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"CE 322","title":"Building System Design","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["DRAW 111"],"requirement":"DRAW 111"},
        {"code":"CE 323","title":"CE Laws, Ethics and Standards","lectureHours":2,"laboratoryHours":0,"units":2,"requirement":"3rd year standing"},
        {"code":"CE 324","title":"Hydrology","lectureHours":2,"laboratoryHours":0,"units":2,"requirement":"3rd year standing"},
        {"code":"CE 325","title":"Hydraulics","lectureHours":4,"laboratoryHours":3,"units":5,"requirement":"3rd year standing"},
        {"code":"CE 326","title":"Principles of Steel Design","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["CE 311"],"requirement":"CE 311"},
        {"code":"CE 327","title":"Principles of Reinforced / Pre-stressed Concrete","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["CE 311"],"requirement":"CE 311"}
      ] },
      { "title": "Summer", "courses": [
        {"code":"OJT","title":"On-the-Job Training (240 hrs)","lectureHours":2,"laboratoryHours":3,"units":3,"requirement":"3rd year standing"}
      ] }
    ] },
    { "title": "4th Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"CE 411","title":"Geotechnical Engineering – Soil Mechanics","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["CE 221"],"requirement":"CE 221"},
        {"code":"CE 412","title":"Principles of Transportation Engineering","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["CE 312"],"requirement":"CE 312"},
        {"code":"CE 413","title":"CE Project 1 with Fieldtrip","lectureHours":1,"laboratoryHours":3,"units":2,"requirement":"4th year standing"},
        {"code":"CE 414","title":"Quantity Surveying","lectureHours":1,"laboratoryHours":3,"units":2,"prerequisites":["CE 322"],"requirement":"CE 322"},
        {"code":"PC 411","title":"Specialization 1 – Reinforced Concrete Design","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"4th year standing"},
        {"code":"PC 412","title":"Specialization 2 – Design of Steel Structures","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"4th year standing"}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"CE 421","title":"CE Project 2","lectureHours":1,"laboratoryHours":3,"units":2,"requirement":"4th year standing"},
        {"code":"CE 422","title":"Construction Methods & Project Management","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"4th year standing"},
        {"code":"PC 421","title":"Specialization 3 – Pre-stressed Concrete Design","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"4th year standing"},
        {"code":"PC 422","title":"Specialization 4 – Foundation & Retaining Wall Design","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"4th year standing"},
        {"code":"PC 423","title":"Specialization 5 – Earthquake Engineering","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["CE 311"],"requirement":"CE 311"}
      ] }
    ] }
  ],
};
