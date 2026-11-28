window.CURRICULUM_PROGRAMS = window.CURRICULUM_PROGRAMS ?? {};
window.CURRICULUM_PROGRAMS.electrical = {
  code: "EE",
  label: "Electrical Engineering",
  name: "Bachelor of Science in Electrical Engineering",
  shortName: "BSEE",
  storageKey: "bsee_grades_v1",
  years: [
    { "title": "1st Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"MATH 111","title":"Differential Calculus","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"CHEM LEC 111","title":"Chemistry for Engineers (Lecture)","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"CHEM LAB 111","title":"Chemistry for Engineers (Laboratory)","lectureHours":0,"laboratoryHours":3,"units":1},
        {"code":"GE 101","title":"Understanding the Self / Pag-unawa sa Sarili","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 102","title":"The Contemporary World / Ang Kasalukuyang Daigdig","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GEE 102","title":"Gender and Society","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 109","title":"PATHFIT 1","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"NSTP 101","title":"ROTC / CWTS / LTS","lectureHours":3,"laboratoryHours":0,"units":3}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"MATH 122","title":"Integral Calculus","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 111"],"requirement":"MATH 111"},
        {"code":"PHYS 121","title":"Physics for Engineers","lectureHours":3,"laboratoryHours":1,"units":4,"prerequisites":["MATH 111"],"requirement":"MATH 111"},
        {"code":"COMP 121","title":"Computer Fundamentals and Programming","lectureHours":1,"laboratoryHours":2,"units":4,"prerequisites":["MATH 122"],"requirement":"CO-REQ MATH 122"},
        {"code":"GE 103","title":"Arts Appreciation / Pagpapahalaga sa Sining","lectureHours":0,"laboratoryHours":3,"units":3},
        {"code":"GE 104","title":"Mathematics in the Modern World / Matematika sa Makabagong Daigdig","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GEE 103","title":"Living in the IT Era","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 110","title":"PATHFIT 2","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"NSTP 102","title":"ROTC / CWTS / LTS","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["NSTP 101"],"requirement":"NSTP 101"}
      ] }
    ] },
    { "title": "2nd Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"MATH 213","title":"Differential Equations","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 122"],"requirement":"MATH 122"},
        {"code":"MECH 211E","title":"Engineering Mechanics (Statics of Rigid Bodies and Dynamics)","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["PHYS 121"],"requirement":"PHYS 121"},
        {"code":"THERMO 211E","title":"Basic Thermodynamics","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["PHYS 121"],"requirement":"PHYS 121"},
        {"code":"CAD 211","title":"Computer-Aided Drafting","lectureHours":0,"laboratoryHours":3,"units":1},
        {"code":"EE 211","title":"Electrical Circuits 1","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["PHYS 121","MATH 122"],"requirement":"PHYS 121, MATH 122"},
        {"code":"EE 212","title":"Environmental Science and Engineering","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"GE 106","title":"Purposive Communication / Malayuning Komunikasyon","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 107","title":"Ethics / Etika","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 111","title":"PATHFIT 3","lectureHours":2,"laboratoryHours":0,"units":2}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"MATH 224","title":"Engineering Data Analysis","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 111"],"requirement":"MATH 111"},
        {"code":"MATH 225","title":"Advanced Mathematics for EE","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 213"],"requirement":"MATH 213"},
        {"code":"EE 221","title":"Electrical Circuits 2","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["EE 211"],"requirement":"EE 211"},
        {"code":"EE 222","title":"Electronic Circuits: Device and Analysis","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["EE 211"],"requirement":"EE 211"},
        {"code":"EE 223","title":"Electromagnetics","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["MATH 213","PHYS 121"],"requirement":"MATH 213, PHYS 121"},
        {"code":"GE 108","title":"Science, Technology and Society / Agham, Teknolohiya at Lipunan","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 109","title":"Readings in Philippine History / Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GEM 101","title":"Life and Works of Rizal","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 112","title":"PATHFIT 4","lectureHours":2,"laboratoryHours":0,"units":2}
      ] }
    ] },
    { "title": "3rd Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"MECH 313E","title":"Fundamentals of Deformable Bodies","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["MECH 211E"],"requirement":"MECH 211E"},
        {"code":"EE 311","title":"Electrical Machines 1 (DC Machineries)","lectureHours":2,"laboratoryHours":6,"units":4,"prerequisites":["EE 221","EE 223"],"requirement":"EE 221, EE 223"},
        {"code":"EE 312","title":"Industrial Electronics","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["EE 222"],"requirement":"EE 222"},
        {"code":"EE 313","title":"Logic Circuit and Switching Theory","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["EE 222"],"requirement":"EE 222"},
        {"code":"EE 314","title":"Fundamentals of Electronic Communication","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["EE 222"],"requirement":"EE 222"},
        {"code":"EE 315","title":"Numerical Methods and Analysis","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["MATH 225"],"requirement":"MATH 225"},
        {"code":"EE 316","title":"Research Methods","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["MATH 224"],"requirement":"MATH 224"},
        {"code":"ME 315E","title":"Fluid Mechanics","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["PHYS 121"],"requirement":"PHYS 121"},
        {"code":"ECON 211","title":"Engineering Economics","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 224"],"requirement":"MATH 224"},
        {"code":"GEE 106","title":"Philippine Popular Culture","lectureHours":3,"laboratoryHours":0,"units":3}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"EE 321","title":"Electrical Machines 2 (AC Machineries)","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["EE 311"],"requirement":"EE 311"},
        {"code":"EE 322","title":"Electrical Apparatus and Devices","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["EE 221"],"requirement":"EE 221"},
        {"code":"EE 323","title":"Microprocessor Systems","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["EE 313"],"requirement":"EE 313"},
        {"code":"EE 324","title":"Feedback Control Systems","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["MATH 225","EE 222"],"requirement":"MATH 225, EE 222"},
        {"code":"EE 325","title":"EE Laws, Codes and Professional Ethics","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["GE 107"],"requirement":"GE 107"},
        {"code":"EE 326","title":"Research Project or Capstone Design Project","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["EE 316"],"requirement":"EE 316"},
        {"code":"ME 321E","title":"Materials Science and Engineering","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["CHEM LEC 111","MECH 313E"],"requirement":"CHEM LEC 111, MECH 313E"},
        {"code":"TECHNO 101","title":"Technopreneurship","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"3rd year standing"}
      ] },
      { "title": "Summer", "courses": [
        {"code":"OJT","title":"On-the-Job Training (240 hrs)","lectureHours":3,"laboratoryHours":0,"units":2,"requirement":"3rd year standing"}
      ] }
    ] },
    { "title": "4th Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"EE 411","title":"Electrical System and Illumination Engineering Design","lectureHours":2,"laboratoryHours":6,"units":5,"prerequisites":["EE 321"],"requirement":"EE 321"},
        {"code":"EE 412","title":"Instrumentation and Control","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["EE 324"],"requirement":"EE 324"},
        {"code":"EE 413","title":"Electrical Standards and Practices","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["EE 325"],"requirement":"EE 325"},
        {"code":"EE 414","title":"Management of Engineering Projects","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["ECON 211"],"requirement":"ECON 211"},
        {"code":"EE ELECT 1","title":"Electrical Engineering Course 1","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"4th year standing"}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"EE 421","title":"Power System Analysis","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["EE 413"],"requirement":"EE 413"},
        {"code":"EE 422","title":"Fundamentals of Power Plant Engineering Design","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["EE 421"],"requirement":"CO-REQ EE 421"},
        {"code":"EE 423","title":"Distribution Systems and Substation Design","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["EE 421"],"requirement":"CO-REQ EE 421"},
        {"code":"EE 424","title":"Seminar/Colloquium/Plant Visit","lectureHours":0,"laboratoryHours":3,"units":1,"requirement":"4th year standing"},
        {"code":"BOSH 101","title":"Basic Occupational Safety and Health","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"EE ELECT 2","title":"Electrical Engineering Course 2","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["EE ELECT 1"],"requirement":"EE ELECT 1"}
      ] }
    ] }
  ],
};
