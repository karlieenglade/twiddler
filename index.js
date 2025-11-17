$(() => {
  const $page = $('#all-contents'); //id in twiddler.html
  const $tweetsDiv = $('<div class="tweets"></div>'); //tweets section
  $page.append($tweetsDiv); //tweets section added to page

  // constructing individual tweets (objects)
  //makes username (w/link), message, and timestamp correctly
  function makeTweet(tweetObj){
    //making tweet class. object with props: user, message, timestamp
    const $tweet = $('<div class="tweet"></div>');

    //making username link --- GOOD ---
    let username = $('<a></a>')
    .addClass('username') // had to add class 'username' as per the tests
    .attr('href', `#${tweetObj.user}`) //streams.users[tweet.user] // + home button, refresh button should work
    .text(`@${tweetObj.user}`) // text of the link @username
    .on('click', function(u) { 
      //first, need to prevent click from taking us to the href # above 
      u.preventDefault(); // this allows the click to take us somewhere else
      //streams.home is filled with tweet objects that each have a user, message, and timestamp key
      // so we can filter through it and get only the current user's tweets
      let userTweets = streams.home.filter(obj => obj.user === tweetObj.user); //array of only the tweet objs by that user
      // console.log($userTweets); // prints to the console when i click username !!!!
      $tweetsDiv.empty(); // clears all tweets from page
      // i need to apply the username, message, and timestamp variables to each tweet obj here 
      //calling function makeTweet on every tweet obj made by user of usernamr
        //then appending those tweets to the entire tweets container $tweetsDiv
      userTweets.slice().reverse().forEach(t => $tweetsDiv.append(makeTweet(t)));
      
    });
  
    //message needs own class "message" --- GOOD ---
    let message = $('<div></div>').addClass('message').text(tweetObj.message);
      
    //time --- GOOD ---
    //if i have tweet.created_at, convert with moment(), if not, it's rn
    let createdAt = tweetObj.created_at ? moment(tweetObj.created_at) : moment();
    //timestamp will need its own tag w/ class TIMESTAMP.    use moment.js
    let time = $('<div></div>').addClass('timestamp'); // or $('div class="timestamp"></div>');  ??
    //then making the text of time set to the createdAt time 
    time.text(createdAt
    //and using moment.js's format method to show time in correct format  
    .format('MMMM Do YYYY, h:mm:ss a'));
    //the human-friendly way "10 min ago" should have its own tag time-since-posted <--no, see below
    let timeSince = $('<div></div>')
    .addClass('humanFriendlyTimestamp') // <-- test checks for this, not "time-since-posted" like instructions say
    // using moment.js fromNow method to show time like "__ minutees ago"
    .text('(' + createdAt.fromNow() + ')');

    //append the the username, message, and timestamp to the tweet
    $tweet.append(username, ":") // : ?
    .append(message)
    .append(time, timeSince);

    return $tweet; 

  } // end of makeTweet function ////////////////////////////////////
  ///////////////////////////////////////////////////////////////////
  
  //variable to keep track of the index of the last tweet on the page / in streams.home array
  let lastTweetIndex = 0; //start at 0 by default, updates after new tweets are added
   // ^^^^ needs to change when user submits their own tweet !!! ****
  //addNewTweets() needs to only add NEW tweets every time it is called
  function addNewTweets(){
  // to only add new tweets, the ones already on the page have to be removed
    //streams.home is an array

    //map loops over the entire array but we don't need the entire array to add new tweets
    //using maps keep the old tweets on the page (BAD)

    //getting the tweets from lastTweetIndex and on. (start at 0) copy
    const $tweets = streams.home.slice(lastTweetIndex);
    //then we need to update this by reassigning lastTweetIndex
      //by assigning it to length of streams.home, we are able to use that number
        //as the slicing point on the next call, to only load NEW tweets
          //since if length is 6, and then new tweets are added, 
            //then we slice at 6, it returns an array of everything from
              //index 6 and after, therefore excluding the previous tweets!
    lastTweetIndex = streams.home.length;
    //then need to isolate each new tweet
    //then call makeTweet on each new tweet to be added so that username, message, and time is correct
    $tweets.forEach(tweet => {
      //and append the proper new tweets to the entire tweets container $tweetsDiv
      $tweetsDiv.prepend(makeTweet(tweet));
    });

    //BUT make sure it's 10+ new tweets every time  --- GOOD ---
    //while the length of the array of tweets in class "tweet" is >10
    let temp = $tweetsDiv.children('.tweet'); //made to variable
    //removing everything after first 10 tweets
    temp.slice(10).remove(); 
    temp = $tweetsDiv.children('.tweet'); //then updating 

    // const text = `@${tweet.user}: ${tweet.message} ` + `${tweet.created_at}`; // will have to change
    //here, text is being made the text content/value of $tweet
    // $tweet.text(text);

    //  console.log($tweets.length); // should always be >= 10
    // $tweetsDiv.append($tweets); //$tweets is added to tweets section
  };  

  

  //call function
  addNewTweets(); //so the page loads .. delete this line later?

  //button for refresh to show new tweets 
    //should be at top of list of tweets
  let button = $('<button></button') // creating the element
  .attr('id', 'new-tweets-button') // sets the id
  .text('Refresh'); // text on the button
  //then make the button functional
  button.on('click', () => {
    //refreshes the page, loads ONLY new tweets (10+) on every click
    //then call the addNewTweets function
    addNewTweets(); 
  });
  // add button to top of page
  $page.prepend(button); // ^^

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// addNewTweets();
  //allow the user to tweet. using writeTweet() in data-generator.js

  //writeTweet() function then addNewTweets() function 

  //need to add a form to $page
    //making form
  let $form = $('<form class="tweet-form"></form>');
  //then add a div. and add a <p> for username input (if !visitor)
                      // and <p> for message/tweet input
                        //then a post button 
  //need div, then p, then label and input
  let $formDiv = $('<div></div>');
  //then append this to $form
  $form.append($formDiv);
  //then creating <p> and appending it to $formDiv
  let $formDivP = $('<p></p>'); // label and input goes in here
  $formDiv.append($formDivP);          
    //do not need username box       
    // $formDivP.append('<label for="username-input">username:</label>'); 
    // $formDivP.append('<input id="username-input"><type="text"/>');
  //making label and textbox for submissions
  
  $formDivP.append('<label for="message-input">message:</label>'); 
  $formDivP.append('<textarea id="message-input"></textarea>');
  //add button to form 
  let $submitButton = $('<input type="submit" value="submit" />');
  $form.append($submitButton);
  //then on click, needs to add the submitted text to the streams.home array
    //WITH CORRECTLY FORMATTED USERNAME, MESSAGE, AND TIMESTAMP properties
      // call makeTweet() somehow ??

  $form.on('submit', function(x) {
    //button type "submit" will always clear the page on click. BAD here
      //prevent clearing the page (and not posting the new tweet) with preventDefault
      x.preventDefault();

      let message = $('#message-input').val(); 
      // let username = window.visitor || "anon";

    //getting the value of what a user submits
    // let $retrieved = $('#msg').val();
    // makeTweet takes a tweet object. we only have the tweetObj.message
    // going to set username to visitor ?? or always "@anon" ? 
    // function addTweet(msg){
    //   let newTweet = {}; // ?
    //   newTweet.user = "anon", //making username
    //   newTweet.message = `${$retrieved}`; // setting the message. needs to be a string
    //   newTweet.created_at = ""; // ??????? how 
    // }
    // streams.home.push(addTweet($retrieved)); // ? 
    // function writeTweet(message){
      // window.visitor = "anon";
      // console.log(visitor); // "anon"
      // console.log(window.visitor); // "anon"
      const tweet ={
        user: "anon", // or can uncomment out window.visitor above and put user: visitor here 
        message: message, 
        created_at: new Date()
      }
      //push this tweet into streams.home. using given utility funcction
      //by calling addTweet(tweet) <-- takes the object that writeTweet creates
      addTweet(tweet);
      //then need to update lastTweetIndex to the new length of streams.home
      lastTweetIndex = streams.home.length;
      //then make the tweet to use it on the page with appropriate classes, etc
        //prepend to top of the tweets container $tweetsDiv
      $tweetsDiv.prepend(makeTweet(tweet)); // using makeTweet function created above
    // }
    //call writeTweet($retrieved)
    // writeTweet($retrieved); //should format tweet then pass it to makeTweet
    //clearing the text box after clicking submit. tweet stays on page
    $('#message-input').val("");
  });

  
  
  
  //append submit button to $form
  // $form.append($submitButton);
  //append form to page
  $page.append($form); //now i have form on page


//   //everything below is from data-generator.js
//   const writeTweet = (message) => {
//   const visitor = window.visitor;

//   if (!visitor) {
//     throw new Error('Set the global visitor property!');
//   }

//   const tweet = {
//     user: visitor,
//     message: message,
//   };
//   addTweet(tweet);
// };

// Utility function for adding tweets to our data structures
const addTweet = (newTweet) => {
  const username = newTweet.user;
  //if username does not exist in streams.users
  if (!streams.users[username]){
    //then make it
    streams.users[username] = [];
  }
  streams.users[username].push(newTweet);
  streams.home.push(newTweet);
};





});
