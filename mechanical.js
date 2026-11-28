window.CURRICULUM_PROGRAMS = window.CURRICULUM_PROGRAMS ?? {};
window.CURRICULUM_PROGRAMS.mechanical = {
  code: "ME",
  label: "Mechanical Engineering",
  name: "Bachelor of Science in Mechanical Engineering",
  shortName: "BSME",
  storageKey: "bsme_grades_v1",
  years: [
    { "title": "1st Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"MATH 111","title":"Differential Calculus","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"CHEM LEC 111","title":"Chemistry for Engineers (Lecture)","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"CHEM LAB 111","title":"Chemistry for Engineers (Laboratory)","lectureHours":0,"laboratoryHours":3,"units":1},
        {"code":"DRAW 111","title":"Engineering Drawing and Plans","lectureHours":0,"laboratoryHours":3,"units":1},
        {"code":"ME 111","title":"Mechanical Engineering Orientation","lectureHours":1,"laboratoryHours":0,"units":1},
        {"code":"GE 101","title":"Understanding the Self / Pag-unawa sa Sarili","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 102","title":"The Contemporary World / Ang Kasalukuyang Daigdig","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GEE 102","title":"Gender and Society","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 109","title":"PATHFIT 1","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"NSTP 101","title":"ROTC / CWTS / LTS","lectureHours":3,"laboratoryHours":0,"units":3}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"MATH 122","title":"Integral Calculus","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 111"],"requirement":"MATH 111"},
        {"code":"PHYS 121","title":"Physics for Engineers","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["MATH 111"],"requirement":"MATH 111"},
        {"code":"COMP 121","title":"Computer Fundamentals and Programming","lectureHours":0,"laboratoryHours":3,"units":1},
        {"code":"GE 103","title":"Arts Appreciation / Pagpapahalaga sa Sining","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 104","title":"Mathematics in the Modern World / Matematika sa Makabagong Daigdig","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GEE 103","title":"Living in the IT Era","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 110","title":"PATHFIT 2","lectureHours":2,"laboratoryHours":0,"units":2},
        {"code":"NSTP 102","title":"ROTC / CWTS / LTS","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["NSTP 101"],"requirement":"NSTP 101"}
      ] }
    ] },
    { "title": "2nd Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"MATH 213","title":"Differential Equations","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 122"],"requirement":"MATH 122"},
        {"code":"MECH 211","title":"Statics of Rigid Bodies","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["PHYS 121","MATH 122"],"requirement":"PHYS 121, MATH 122"},
        {"code":"ME TECH 211","title":"Workshop Theory and Practice","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["DRAW 111"],"requirement":"2nd year standing, DRAW 111"},
        {"code":"THERMO 211","title":"Thermodynamics 1","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["PHYS 121","MATH 122"],"requirement":"PHYS 121, MATH 122"},
        {"code":"CAD 211","title":"Computer-Aided Drafting","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["DRAW 111"],"requirement":"DRAW 111"},
        {"code":"EE 201","title":"Basic Electrical Engineering","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["PHYS 121","MATH 122"],"requirement":"PHYS 121, MATH 122"},
        {"code":"GE 106","title":"Purposive Communication / Malayuning Komunikasyon","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 107","title":"Ethics / Etika","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 111","title":"PATHFIT 3","lectureHours":2,"laboratoryHours":0,"units":2}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"MATH 224","title":"Engineering Data Analysis","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 122"],"requirement":"MATH 122"},
        {"code":"MATH 225","title":"Advanced Mathematics for ME","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MATH 213"],"requirement":"MATH 213"},
        {"code":"MECH 222","title":"Dynamics of Rigid Bodies","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["MECH 211"],"requirement":"MECH 211"},
        {"code":"ME TECH 222","title":"Machine Shop Theory","lectureHours":0,"laboratoryHours":6,"units":2,"prerequisites":["ME TECH 211"],"requirement":"ME TECH 211"},
        {"code":"ME MNGT 221","title":"Engineering Management","lectureHours":2,"laboratoryHours":0,"units":2,"requirement":"2nd year standing"},
        {"code":"THERMO 222","title":"Thermodynamics 2","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["THERMO 211"],"requirement":"THERMO 211"},
        {"code":"EE 202","title":"Basic Electronics","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["EE 201","MATH 225"],"requirement":"EE 201, MATH 225"},
        {"code":"GE 108","title":"Science, Technology and Society / Agham, Teknolohiya at Lipunan","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"GE 109","title":"Readings in Philippine History / Mga Babasahin Hinggil sa Kasaysayan ng Pilipinas","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"PE 112","title":"PATHFIT 4","lectureHours":2,"laboratoryHours":0,"units":2}
      ] }
    ] },
    { "title": "3rd Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"MECH 313","title":"Mechanics of Deformable Bodies","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["MECH 222"],"requirement":"MECH 222"},
        {"code":"COMP 312","title":"Computer Applications for ME","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["CAD 211","COMP 121"],"requirement":"CAD 211, COMP 121"},
        {"code":"ME 312","title":"Machine Elements","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["MECH 222"],"requirement":"MECH 222"},
        {"code":"ME 313","title":"Vibration Engineering","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["MATH 225"],"requirement":"MATH 225"},
        {"code":"ME 314","title":"Heat Transfer","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["THERMO 222"],"requirement":"THERMO 222"},
        {"code":"ME 315","title":"Fluid Mechanics","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["THERMO 211","MECH 222"],"requirement":"THERMO 211, MECH 222"},
        {"code":"EE 301","title":"DC and AC Machinery","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["EE 202"],"requirement":"EE 202"},
        {"code":"GEE 108","title":"Environmental Science","lectureHours":3,"laboratoryHours":0,"units":3},
        {"code":"ECON 211","title":"Engineering Economics","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"3rd year standing"}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"ME 321","title":"Materials Science & Engineering for ME","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["MECH 313","CHEM LEC 111"],"requirement":"MECH 313, CHEM LEC 111"},
        {"code":"ME 322","title":"Refrigeration Systems","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["ME 314","ME 315"],"requirement":"ME 314, ME 315"},
        {"code":"ME 323","title":"Fluid Machineries","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["ME 315"],"requirement":"ME 315"},
        {"code":"ME 324","title":"Combustion Engineering","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["ME 314","CHEM LEC 111"],"requirement":"ME 314, CHEM LEC 111"},
        {"code":"ME 326","title":"Mechanical Engineering Laboratory 1","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["ME 324"],"requirement":"3rd year standing, ME 324"},
        {"code":"ME ELECT 321","title":"Mechanical Engineering Elective 1 (Energy Engineering & Management)","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["ME 314","ECON 211"],"requirement":"ME 314, ECON 211"},
        {"code":"RES 321","title":"Methods of Research","lectureHours":1,"laboratoryHours":0,"units":1,"prerequisites":["ECON 211","MATH 224"],"requirement":"ECON 211, MATH 224"},
        {"code":"TECHNO 101","title":"Technopreneurship","lectureHours":3,"laboratoryHours":0,"units":3,"requirement":"3rd year standing"},
        {"code":"GEM 101","title":"Life and Works of Rizal","lectureHours":3,"laboratoryHours":0,"units":3}
      ] },
      { "title": "Summer", "courses": [
        {"code":"OJT","title":"On-the-Job Training (240 hrs)","lectureHours":0,"laboratoryHours":3,"units":1,"requirement":"3rd year standing"}
      ] }
    ] },
    { "title": "4th Year", "semesters": [
      { "title": "1st Semester", "courses": [
        {"code":"ME 411","title":"Air-Conditioning and Ventilation Systems","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["ME 322"],"requirement":"ME 322"},
        {"code":"ME 412","title":"Control Engineering","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["EE 301"],"requirement":"EE 301"},
        {"code":"ME 413","title":"Machine Design 1","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["ME 312","ME 321"],"requirement":"ME 312, ME 321"},
        {"code":"ME 414","title":"Mechanical Engineering Laboratory 2","lectureHours":0,"laboratoryHours":6,"units":2,"prerequisites":["ME 326","ME 323"],"requirement":"ME 326, ME 323"},
        {"code":"ME 415","title":"ME Project Study 1","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["RES 321","TECHNO 101"],"requirement":"RES 321, TECHNO 101, 4th year standing"},
        {"code":"ME 416","title":"Power Plant Design with Renewable Energy","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["ME 324","ME 323"],"requirement":"ME 324, ME 323"},
        {"code":"ME ELECT 412","title":"Mechanical Engineering Elective 2 (Heating, Ventilating, Air-Conditioning & Refrigeration)","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["ME ELECT 321","ME 322"],"requirement":"ME ELECT 321, ME 322"}
      ] },
      { "title": "2nd Semester", "courses": [
        {"code":"BOSH 101","title":"Basic Occupational Safety and Health","lectureHours":3,"laboratoryHours":0,"units":3,"prerequisites":["OJT"],"requirement":"MNGT 211, OJT"},
        {"code":"ME 421","title":"Manufacturing & Industrial Processes with Plant Visits","lectureHours":1,"laboratoryHours":0,"units":1,"requirement":"4th year standing"},
        {"code":"ME 422","title":"ME Laws, Ethics, Contracts, Codes & Standards","lectureHours":2,"laboratoryHours":0,"units":2,"prerequisites":["GE 107"],"requirement":"4th year standing, GE 107"},
        {"code":"ME 424","title":"Machine Design 2","lectureHours":2,"laboratoryHours":3,"units":3,"prerequisites":["ME 413"],"requirement":"ME 413"},
        {"code":"ME 425","title":"Mechanical Engineering Laboratory 3","lectureHours":0,"laboratoryHours":6,"units":2,"prerequisites":["ME 414","ME 416"],"requirement":"ME 414, ME 416"},
        {"code":"ME 426","title":"ME Project Study 2","lectureHours":0,"laboratoryHours":3,"units":1,"prerequisites":["ME 415"],"requirement":"ME 415"},
        {"code":"ME 427","title":"Industrial Plant Engineering","lectureHours":3,"laboratoryHours":3,"units":4,"prerequisites":["ME 411","ME 416"],"requirement":"ME 411, ME 416"}
      ] }
    ] }
  ],
};
