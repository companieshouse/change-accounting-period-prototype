const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()


module.exports=router;

// Show session data and URLs in the terminal  
router.use((req, res, next) => {  
  const log = {  
    method: req.method,  
    url: req.originalUrl,  
    data: req.session.data  
  }  
  console.log(JSON.stringify(log, null, 2))  
  next()  
}) 

// ******* sign-in-email javascript ********************************
router.get('/v1/sign-in-email', function (req, res) {
  // Set URl
  res.render('v1/sign-in-email', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/sign-in-email', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (req.session.data['email'] === '') {
    // No value so add error to array
    errors.push({
      text: 'Enter your email address',
      href: '#email'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/sign-in-email', {
      errorEmail: true,
      errorList: errors
    })
  } else 
    {
      res.redirect('/v1/sign-in-password')
    }
})


// ******* sign-in-password javascript ********************************
router.get('/v1/sign-in-password', function (req, res) {
  // Set URl
  res.render('v1/sign-in-password', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/sign-in-password', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (req.session.data['password'] === '') {
    // No value so add error to array
    errors.push({
      text: 'Enter your password',
      href: '#password'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/sign-in-password', {
      errorPassword: true,
      errorList: errors
    })
  } else 
    {
      res.redirect('/v1/company-number')
    }
})


// ******* company-number javascript ********************************
router.get('/v1/company-number', function (req, res) {
  // Set URl
  res.render('v1/company-number', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/company-number', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (req.session.data['companyNumber'] === '') {
    // No value so add error to array
    errors.push({
      text: 'Enter the company number',
      href: '#companyNumber'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/company-number', {
      errorCompanyNumber: true,
      errorList: errors
    })
  } else 
    {
      res.redirect('/v1/confirm-company')
    }
})


// ******* confirm-company javascript ********************************
router.get('/v1/confirm-company', function (req, res) {
  // Set URl
  res.render('v1/confirm-company', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/confirm-company', function (req, res) {
  res.redirect('/v1/auth-code')
})


// ******* auth-code javascript ********************************
router.get('/v1/auth-code', function (req, res) {
  // Set URl
  res.render('v1/auth-code', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/auth-code', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (req.session.data['authCode'] === '') {
    // No value so add error to array
    errors.push({
      text: 'Enter the company authentication code',
      href: '#authCode'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/auth-code', {
      errorAuthCode: true,
      errorList: errors
    })
  } else 
    {
      res.redirect('/v1/choose-period')
    }
})


// ******* choose-period javascript ********************************
router.get('/v1/choose-period', function (req, res) {
  // Set URl
  res.render('v1/choose-period', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/choose-period', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (typeof req.session.data['period'] === 'undefined') {
    // No value so add error to array
    errors.push({
      text: 'Select the accounting period would you like to change',
      href: '#period'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/choose-period', {
      errorPeriod: true,
      errorList: errors
    })
  } else 
    {
      res.redirect('/v1/period-end-date')
    }
})


// ******* period-end-date javascript ******************************
router.get('/v1/period-end-date', function (req, res) {
  // Set URl
  res.render('/v1/period-end-date', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/period-end-date', function (req, res) {
  // Create empty array and set error variables to false
  var errors = []
  var dayHasError = false
  var monthHasError = false
  var yearHasError = false
  var IncorrectDate = false
  var detailsError = false

    // Check if user has filled out a day
  if (req.session.data['periodDate-day'] === '') {
    // No value so add error to array
    dayHasError = true
    detailsError = true
    errors.push({
      text: 'The date must include a day',
      href: '#periodDate-day'
    })
  }

  // Check if user has filled out a month
  if (req.session.data['periodDate-month'] === '') {
    // No value so add error to array
    monthHasError = true
    detailsError = true
    errors.push({
      text: 'The date must include a month',
      href: '#periodDate-day'
    })
  }

  // Check if user has filled out a year
  if (req.session.data['periodDate-year'] === '') {
    // No value so add error to array
    yearHasError = true
    detailsError = true
    errors.push({
      text: 'The date must include a year',
      href: '#periodDate-day'
    })
  }

    // Check if user has filled out a year
  if (req.session.data['periodDate-day'] === '30') {
    // No value so add error to array
    IncorrectDate = true
    detailsError = true
    errors.push({
      text: 'Enter a date between *** and ***',
      href: '#errorIncorrectDate'
    })
  }

  // Check if eother filed not filled out
  if (detailsError) {
    // Re-show page with error value as true so errors will show
    res.render('v1/period-end-date', {
      errorPeriodDay: dayHasError,
      errorPeriodMonth: monthHasError,
      errorPeriodYear: yearHasError,
      errorIncorrectDate: IncorrectDate,
      errorPeriodEndDate: detailsError,
      errorList: errors
    })
  // At least one other request in last 5 years
  } else if ((req.session.data['companyNumber'] === '12345678'))
  {
    res.redirect('/v1/reason-for-change')
  } else
  {
    res.redirect('/v1/check-details')
  }
})


// ******* check-details javascript ********************************
router.get('/v1/check-details', function (req, res) {
  // Set URl
  res.render('v1/check-details', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/check-details', function (req, res) {
  res.redirect('/v1/request-submitted')
})


// ******* change-reason javascript ********************************
router.get('/v1/change-reason', function (req, res) {
  // Set URl
  res.render('v1/change-reason', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/reason-for-change', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (typeof req.session.data['reason'] === 'undefined') {
    // No value so add error to array
    errors.push({
      text: 'Select why you want to change the accounting period',
      href: '#reason'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/reason-for-change', {
      errorReason: true,
      errorList: errors
    })
  } // add name
  else if ((req.session.data['reason'] === 'administration'))
  {
    res.redirect('/v1/check-details')
  } 
  else if ((req.session.data['reason'] === 'secretaryState'))
  {
    res.redirect('/v1/secretary-code')
  } 
  else if ((req.session.data['reason'] === 'linkedCompany'))
  {
    res.redirect('/v1/linked-company-number')
  }
    
})



// ******* linked-company-number javascript ********************************
router.get('/v1/linked-company-number', function (req, res) {
  // Set URl
  res.render('v1/linked-company-number', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/linked-company-number', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (req.session.data['linkedCompanyNumber'] === '') {
    // No value so add error to array
    errors.push({
      text: 'Enter the company number of the parent or child company',
      href: '#linkedCompanyNumber'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/linked-company-number', {
      errorLinkedCompanyNumber: true,
      errorList: errors
    })
  } else 
    {
      res.redirect('/v1/confirm-linked-company')
    }
})


// ******* confirm-linked-company javascript ********************************
router.get('/v1/confirm-linked-company', function (req, res) {
  // Set URl
  res.render('v1/confirm-linked-company', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/confirm-linked-company', function (req, res) {
  res.redirect('/v1/linked-company-relationship')
})



// ******* linked-company-relationship javascript ********************************
router.get('/v1/linked-company-relationship', function (req, res) {
  // Set URl
  res.render('v1/linked-company-relationship', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/linked-company-relationship', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (typeof req.session.data['relationship'] === 'undefined') {
    // No value so add error to array
    errors.push({
      text: 'Select what the relationship between the companies',
      href: '#relationship'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/linked-company-relationship', {
      errorRelationship: true,
      errorList: errors
    })
  } 
  else
  {
    res.redirect('/v1/check-details')
  }   
})


// ******* secretary-code javascript ********************************
router.get('/v1/secretary-code', function (req, res) {
  // Set URl
  res.render('v1/secretary-code', {
    currentUrl: req.originalUrl
  })
})

router.post('/v1/secretary-code', function (req, res) {
  // Create empty array
  var errors = []

  // Check if user has filled out a value
  if (req.session.data['secretaryCode'] === '') {
    // No value so add error to array
    errors.push({
      text: 'Enter the code provided on your Secretary of State authorisation letter',
      href: '#secretaryCode'
    })

    // Re-show page with error value as true so errors will show
    res.render('v1/secretary-code', {
      errorSecretaryCode: true,
      errorList: errors
    })
  } else 
    {
      res.redirect('/v1/check-details')
    }
})