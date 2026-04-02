-- phpMyAdmin SQL Dump
-- version 4.8.4
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 02, 2024 at 06:12 AM
-- Server version: 10.4.24-MariaDB
-- PHP Version: 7.0.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `247torax`
--

-- --------------------------------------------------------

--
-- Table structure for table `ads`
--

CREATE TABLE `ads` (
  `id` int(11) NOT NULL,
  `adsNo` varchar(255) NOT NULL,
  `type` enum('paid','free') NOT NULL DEFAULT 'free',
  `userId` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `category` enum('escorts','male-escorts','massage') NOT NULL,
  `address` text NOT NULL,
  `postal_code` varchar(255) NOT NULL,
  `city` varchar(255) NOT NULL,
  `state` varchar(255) DEFAULT NULL,
  `area` varchar(255) NOT NULL,
  `contact_no` varchar(255) NOT NULL,
  `age` varchar(255) NOT NULL,
  `email_address` text NOT NULL,
  `is_whatsapp` tinyint(1) NOT NULL DEFAULT 0,
  `is_call` tinyint(1) NOT NULL DEFAULT 0,
  `is_admin` tinyint(4) NOT NULL DEFAULT 0,
  `status` enum('pending','publish','rejected','deleted','active','inactive','expired') NOT NULL DEFAULT 'pending',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `ads`
--

INSERT INTO `ads` (`id`, `adsNo`, `type`, `userId`, `title`, `slug`, `description`, `category`, `address`, `postal_code`, `city`, `state`, `area`, `contact_no`, `age`, `email_address`, `is_whatsapp`, `is_call`, `is_admin`, `status`, `createdAt`, `updatedAt`) VALUES
(1, 'AD2023-I0000001', 'paid', 3, 'F gcufu', 'f-gcufu', 'Vytgyvtvfvgcgvy gdvrvrvr tbrvr rfrfef f grgrgrrftfrftfyfyfu', 'escorts', '', '766667', 'delhi', 'delhi-region', '', '8888888888', '25', 'mahichoudhary5145@gmail.com', 0, 0, 0, 'deleted', '2023-09-20 09:43:00', '2023-09-20 14:52:19'),
(2, 'AD2023-B0000002', 'free', 1, 'No advance cash on delivery ', 'no-advance-cash-on-delivery', '<p>Best service in your area ..best girls ....best deals for u ..beautiful girls ..no advance ..no cheating ...better service</p>', 'escorts', 'Whole Bangalore ', '560002', 'bangalore', 'karnataka', 'All Bangalore ', '77357570606', '19', 'rajachoudhary0606@gmail.com', 1, 1, 1, 'publish', '2023-09-20 14:52:09', '2023-09-23 15:38:26'),
(3, 'AD2023-Q0000003', 'free', 1, 'No Advance cash on delivery available', 'no-advance-cash-on-delivery-available', '<p>Best service in Jaipur.&nbsp; A one staff all Jaipur available&nbsp;</p><p>All girls are available no cheating&nbsp;</p>', 'escorts', 'All Jaipur city ', '302021', 'jaipur', 'rajasthan', 'All Jaipur ', '7357580606', '19', 'choudharyram45@gmail.com', 1, 1, 1, 'publish', '2023-09-21 12:03:04', '2023-09-21 12:03:04'),
(4, 'AD2023-M0000004', 'free', 1, 'Only Cod ..no advance ', 'only-cod-no-advance', '<p>Low price best service provider ...best call girl sevice provider ..vip and hot service provider</p>', 'escorts', 'All Bangalore ', '560001', 'bangalore', 'karnataka', 'Bangalore ', '7357580606', '19', 'ramchoudhary5656@gmail.com', 1, 1, 1, 'publish', '2023-09-21 22:41:38', '2023-09-21 22:41:38'),
(5, 'AD2023-R0000005', 'free', 1, 'Only cod. Advance no ', 'only-cod-advance-no', '<p>Hot and sexy girls available in very cheap price ..no advance only cod available&nbsp;</p>', 'escorts', 'All Bangalore ', '530068', 'bangalore', 'karnataka', 'All bananas ', '9743706060', '20', 'rajachoudhary8989@gmail.com', 1, 1, 1, 'publish', '2023-09-21 22:44:13', '2023-09-21 22:44:13'),
(6, 'AD2023-M0000006', 'free', 1, 'Cod available no advance ', 'cod-available-no-advance', '<p>Fully vip ser in your city with cash on delivery full genuine work all girls are hot&nbsp;</p>', 'escorts', 'All Bangalore ', '560002', 'bangalore', 'karnataka', 'All Bangalore ', '9743406060', '18', 'madanchoudhary8787@gmail.com', 1, 1, 1, 'publish', '2023-09-21 22:46:53', '2023-09-21 22:46:53'),
(7, 'AD2023-J0000007', 'free', 1, 'Without advance ', 'without-advance', '<p>Hot and sexy girls are avaiable here a1 girls with best services fully genuine work</p>', 'escorts', 'All Bangalore ', '560003', 'bangalore', 'karnataka', 'All Bangalore ', '7737395557', '19', 'banaglore7878@gmail.com', 1, 1, 1, 'publish', '2023-09-21 22:49:37', '2023-09-23 15:37:53'),
(8, 'AD2023-Q0000008', 'free', 1, 'Cod available without advance', 'cod-available-without-advance', '<p>Fully sexy girls are available best escourts in your city no advance&nbsp;</p>', 'escorts', 'All Bangalore ', '560004', 'bangalore', 'karnataka', 'All Bangalore ', '8852805338', '21', 'choudharyrahul5558647@gmail.com', 1, 1, 1, 'publish', '2023-09-21 22:52:05', '2023-09-21 22:52:05'),
(9, 'AD2023-B0000009', 'free', 1, 'No advance ', 'no-advance', '<p>sexy girls avaialbe here ..best call girl provider in your city <br></p>', 'escorts', 'All Bangalore ', '560005', 'bangalore', 'karnataka', 'All Bangalore ', '8852805338', '19', 'bhakoab@gmail.com', 1, 1, 1, 'publish', '2023-09-21 22:53:52', '2023-09-21 22:53:52'),
(10, 'AD2023-A0000010', 'free', 1, 'Cod available ', 'cod-available', '<p>Callgirl service available for 24 hours hot and vip girls full enjoyment every moment&nbsp;</p>', 'escorts', 'All Bangalore ', '560007', 'bangalore', 'karnataka', 'All Bangalore ', '9587584472', '19', 'choudhary79796538@gmail.com', 1, 1, 1, 'publish', '2023-09-21 22:56:24', '2023-09-21 22:56:24'),
(11, 'AD2023-J0000011', 'free', 1, 'Bangalore call girl service safe and secure service ', 'bangalore-call-girl-service-safe-and-secure-service', '<p>Fully sexy girls hot girls full enjoy 24 hours in cheap price safe and secure service</p>', 'escorts', 'All Bangalore ', '560006', 'bangalore', 'karnataka', 'All Bangalore ', '7023188652', '19', 'vgisbeian@gmail.com', 1, 1, 1, 'publish', '2023-09-21 22:58:26', '2024-02-29 00:33:39'),
(12, 'AD2023-L0000012', 'free', 1, 'No advance only cash on delivery safe and secure service ', 'no-advance-only-cash-on-delivery-safe-and-secure-service', '<p>Call girl with free home delivery at your door without extra charges</p>', 'escorts', 'Jaipur', '302022', 'jaipur', 'rajasthan', 'All jaipur', '7357580606', '18', 'hauyeva@gmail.com', 1, 1, 1, 'publish', '2023-09-22 01:58:15', '2023-09-24 01:29:54'),
(13, 'AD2023-I0000013', 'free', 1, 'Fully sexy girls', 'fully-sexy-girls', '<p>College girls are available full night at low price in your city</p>', 'escorts', 'Jaipur', '302021', 'jaipur', 'rajasthan', 'All jaipur', '9743706060', '20', 'cdigcdin@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:00:18', '2023-09-23 15:44:44'),
(14, 'AD2023-D0000014', 'free', 1, 'Full enjoy without advance payment', 'full-enjoy-without-advance-payment', '<p>Enjoy sexual lyf with our fully sexy girls at full night on cheap price</p>', 'escorts', 'Jaipur', '302025', 'jaipur', 'rajasthan', 'Jaipur', '9743406060', '21', 'fduvdivd@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:02:38', '2023-09-23 15:44:11'),
(15, 'AD2023-N0000015', 'free', 1, 'CASH on delivery no any advance payment Full payment cash on delivery ', 'cash-on-delivery-no-any-advance-payment-full-payment-cash-on-delivery', '<p>Fully independent call girls are available full night with rare sex</p>', 'escorts', 'Jaipur', '302026', 'jaipur', 'rajasthan', 'Jaipur', '7737395557', '20', 'fsygcsuib@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:04:40', '2023-09-24 01:28:30'),
(16, 'AD2023-R0000016', 'free', 1, 'Cod available no advance payment Full payment cash on delivery ', 'cod-available-no-advance-payment-full-payment-cash-on-delivery', '<p>Fully sexy girls available here at low prices without advance money</p>', 'escorts', 'Jaipur ', '302027', 'jaipur', 'rajasthan', 'Jaipur ', '8852805338', '20', 'csuuxsu@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:07:18', '2023-09-24 01:29:41'),
(17, 'AD2023-G0000017', 'free', 1, 'Full night enjoy no advance payment Full payment cash on delivery ', 'full-night-enjoy-no-advance-payment-full-payment-cash-on-delivery', '<p>Enjoy your sex lyf with our beautiful girls without taking advance money</p>', 'escorts', 'Jaipur ', '302028', 'jaipur', 'rajasthan', 'Jaipur ', '8852805338', '20', 'vayasgiB@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:09:10', '2023-09-24 01:26:08'),
(18, 'AD2023-J0000018', 'free', 1, 'College girls', 'college-girls', '<p>Enjoy newly college girls and all enjoy your sexual lyf stress free lyf</p>', 'escorts', 'Jaipur', '302030', 'jaipur', 'rajasthan', 'Jaipur', '9587584472', '20', 'gaieuavia@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:11:14', '2023-09-23 15:42:55'),
(19, 'AD2023-N0000019', 'free', 1, 'No advance payment direct pay to girl', 'no-advance-payment-direct-pay-to-girl', '<p>Enjoy newly escourt girls with no advance full night enjoy with girls</p>', 'escorts', 'Jaipur', '302022', 'jaipur', 'rajasthan', 'Jaipur', '7023188652', '20', 'gaywia@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:13:30', '2023-11-07 09:32:28'),
(20, 'AD2023-G0000020', 'free', 1, 'No advance only cod.', 'no-advance-only-cod', '<p>Enjoy fully sexy girls enjoy your day with ultimate sex without paying advance</p>', 'escorts', 'Udaipur', '313001', 'udaipur', 'rajasthan', 'Udaipur ', '7357580606', '20', 'fssuhd@gmsil.com', 0, 0, 1, 'publish', '2023-09-22 02:16:17', '2023-09-22 02:16:17'),
(21, 'AD2023-I0000021', 'free', 1, 'College girls all', 'college-girls-all', '<p>Enjoy college girls on cheap price with us enjoy your night here&nbsp;</p>', 'escorts', 'Udaipur ', '313002', 'udaipur', 'rajasthan', 'Udaipur ', '9743706060', '21', 'vaahiwavav@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:18:17', '2023-09-23 15:37:08'),
(22, 'AD2023-Y0000022', 'free', 1, 'No Advance payment cash on delivery full safe and secure service ', 'no-advance-payment-cash-on-delivery-full-safe-and-secure-service', '<p>Newly added in our escourt service good and best service fo you&nbsp;</p>', 'escorts', 'Udaipur ', '313003', 'udaipur', 'rajasthan', 'Udaipur ', '9743406060', '20', 'gavauwa@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:20:22', '2023-09-24 01:23:11'),
(23, 'AD2023-Y0000023', 'free', 1, 'Enjoy call girls service', 'enjoy-call-girls-service', '<p>enjoy fully sexy girls in your city at low price and best service next time u also join us&nbsp;</p>', 'escorts', 'Udaipur ', '313004', 'udaipur', 'rajasthan', 'Udaipur ', '7737395557', '21', 'gsgsosh@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:23:09', '2023-09-23 15:36:11'),
(24, 'AD2023-F0000024', 'free', 1, 'THE ROYAL ESCORT - HARD SEX 100% SAFE AND SECURE DOORSTEP OUTCALL AND INCALL AVAILABLE IN', 'the-royal-escort-hard-sex-safe-and-secure-doorstep-outcall-and-incall-available-in', '<p>Sexy girls in your city with our room and hotel your choose also your hotel and enjoy sexy girls</p>', 'escorts', 'Udaipur ', '313005', 'udaipur', 'rajasthan', 'Udaipur ', '8852805338', '20', 'hahahaabab@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:25:31', '2023-09-24 01:22:15'),
(25, 'AD2023-M0000025', 'free', 1, 'CASH on delivery Dirket genuine service ', 'cash-on-delivery-dirket-genuine-service', '<p>If u want sexy girls in your city then join us we will provide u fully sexy girls</p>', 'escorts', 'Udaipur ', '313006', 'udaipur', 'rajasthan', 'Udaipur ', '9587584472', '19', 'hahzshvaags@gmail.com', 1, 1, 1, 'publish', '2023-09-22 02:28:15', '2023-09-24 01:24:52'),
(26, 'AD2023-I0000026', 'free', 1, 'image counter 1/2 High profile college girl models and house wife available in all', 'image-counter-high-profile-college-girl-models-and-house-wife-available-in-all', '<p>We will provide you sexy girls at low price in your city fully independent college girls</p>', 'escorts', 'Udaipur ', '313007', 'udaipur', 'rajasthan', 'Udaipur ', '7023188652', '22', 'hsvahs@gamil.com', 1, 1, 1, 'publish', '2023-09-22 02:30:26', '2023-10-26 20:25:53'),
(27, 'AD2023-Y0000027', 'free', 1, 'No any advance payment dirket pay to the girl ', 'no-any-advance-payment-dirket-pay-to-the-girl', '<p>No any advance payment Full payment cash on delivery full service genuine service no Any additional charges&nbsp;</p>', 'escorts', 'Chennai t Nagar ', '600001', 'chennai', 'tamil-nadu', 'All Chennai ', '9964090606', '21', 'ps3988212@gmail.com', 1, 1, 1, 'publish', '2023-09-24 01:39:16', '2023-09-24 01:43:00'),
(28, 'AD2023-L0000028', 'free', 1, 'Full payment pay to the girl cash on delivery ', 'full-payment-pay-to-the-girl-cash-on-delivery', '<p>No any advance payment Full payment cash on delivery no any additional charges full safe and secure service&nbsp;</p>', 'escorts', 'Chennai ', '600001', 'chennai', 'tamil-nadu', 'Chennai all', '7357580606', '23', 'ps3988212@gmail.com', 1, 1, 1, 'publish', '2023-09-24 01:42:13', '2023-09-24 01:44:30'),
(29, 'AD2023-X0000029', 'free', 1, 'No any advance payment Full payment cash ', 'no-any-advance-payment-full-payment-cash', '<p>No any advance payment Full payment cash on delivery no any advance payment Full payment cash on delivery no any advance payment Full payment cash&nbsp;</p>', 'escorts', 'All Chennai ', '600001', 'chennai', 'tamil-nadu', 'T nagar', '7357580606', '23', 'ps3988212@gmail.com', 0, 0, 1, 'publish', '2023-09-30 13:12:49', '2023-09-30 13:12:49'),
(30, 'AD2023-S0000030', 'free', 1, 'Payment cash on delivery so please massage me on WhatsApp ', 'payment-cash-on-delivery-so-please-massage-me-on-whatsapp', '<p>No any advance payment Full payment cash on delivery no any advance payment Full payment cash safe and secure service&nbsp;</p>', 'escorts', 'All mummabi ', '400001', 'mumbai-central', 'maharashtra', 'Central ', '7023188652', '23', 'ps3988212@gmail.com', 0, 0, 1, 'publish', '2023-09-30 13:15:44', '2023-09-30 13:15:44'),
(31, 'AD2023-C0000031', 'free', 1, 'Cash on delivery available no advance payment call girl pune ', 'cash-on-delivery-available-no-advance-payment-call-girl-pune', '<p>No any advance payment Full payment cash on delivery no any additional charges full safe and secure service&nbsp;</p>', 'escorts', 'All Pune ', '410014', 'pune', 'maharashtra', 'Pune junction ', '9587584472', '23', 'sp3988212@gmail.com', 1, 1, 1, 'publish', '2023-09-30 13:19:07', '2023-10-26 20:25:09'),
(32, 'AD2023-P0000032', 'free', 1, 'No additional charge full payment cash on delivery ', 'no-additional-charge-full-payment-cash-on-delivery', '<p>No any advance payment Full payment cash on delivery no any advance payment Full payment cash on delivery&nbsp;</p>', 'escorts', 'All hyd', '500001', 'hyderabad', 'telangana', 'Banjara hills ', '9587584472', '23', 'susma22@gamil.com', 0, 0, 1, 'publish', '2023-09-30 13:21:50', '2023-09-30 13:21:50'),
(33, 'AD2023-L0000033', 'free', 1, 'Hyderabad call girl service ', 'hyderabad-call-girl-service', '<p>No Advance payment Full payment cash on delivery no any advance payment Full payment cash&nbsp;</p>', 'escorts', 'All hyd ', '500001', 'hyderabad', 'telangana', 'Banjara hills ', '9587584472', '21', 'tarisha22@gamil.com', 0, 0, 1, 'publish', '2023-09-30 13:24:05', '2023-09-30 13:24:05'),
(34, 'AD2023-L0000034', 'free', 1, 'Hyderabad Escorts | 9892.9164.32 Female Escort Service 24x7', 'hyderabad-escorts-female-escort-service-x', '<p><br></p><p>No Advance no&nbsp; Booking full payment give to the girl full safe and secure service&nbsp;</p>', 'escorts', 'All Hyderabad ', '500001', 'hyderabad', 'telangana', 'Banjara hills ', '7357580606', '23', 'tarisha22@gamil.com', 0, 0, 1, 'publish', '2023-09-30 13:55:42', '2023-09-30 13:55:42'),
(35, 'AD2023-B0000035', 'free', 1, 'PUNE HOME AND HOTEL SERVICE AVAILABLE FULL SAFE AND SECURE SERVICE AVAILABLE', 'pune-home-and-hotel-service-available-full-safe-and-secure-service-available', '<p>Call/Whatsapp BEST CALL GIRL ESCORTS SERVICE IN/OUT CALL LOW RATE CALL to we have a lot of horny call girl in in our team. Who can give massive sexual pleasure to their client\'s. Our high profile escort are not only for sexual pleasure they also give a girl friend like experience. These experienced escort girls are from various cities of India and foreigner girls also available for your hungry needs. It’s all your choice to select the girl as per your desire and we make sure you will enjoy every moment with lots of fun and excitement.</p><p>We offer both Incall and Outcall service available 24x7. We guaranty full satisfaction LOW RATE FELL THE HEAVENLY TOUCH WITH ALL POSITION ....WAIT TO SUCK YOUR BODY</p><p><br></p><p>Our escort profiles</p><p><br></p><p>•College Girls</p><p><br></p><p>•Housewives</p><p><br></p><p>•High Profile Girls</p><p><br></p><p>•Ramp Models</p><p><br></p><p>•Foreigner Girls</p><p><br></p><p>Our escort services</p><p><br></p><p>•HJ (Hand Job)</p><p><br></p><p>•BJ (Blowjob)</p><p><br></p><p>•CBJ (Covered Blow Job)</p><p><br></p><p>•Oral</p><p><br></p><p>•Sex with a condom</p><p><br></p><p>•FK (French kissing)</p><p><br></p><p>•Kissing with tongue</p><p><br></p><p>•O-Level (Oral sex)</p><p><br></p><p>•Long Silky Brown Hair</p><p><br></p><p>•Massage</p><p><br></p><p>•69 (69 sex)</p><p><br></p><p>•A-Level (5 start Escort)</p><p><br></p><p>•Covered (Covered blowjob)</p><p><br></p><p>•Dating</p><p><br></p><p>The escort agencies always try their best to keep their clients happy. To do that they do every possible thing they can. They make sure that their girls are pretty. Also, they should have an appealing figure. Girls with average looks have no place here. They must be smart and talented. The women must also be very</p>', 'escorts', 'All over Pune ', '410014', 'pune', 'maharashtra', 'PUNE junction ', '9587584472', '23', 'sp3988212@gmail.com', 0, 0, 1, 'publish', '2023-09-30 13:58:20', '2023-09-30 13:58:20'),
(36, 'AD2023-E0000036', 'free', 1, 'FULL CASH PAYMENT CALL GIRLS SARVICE FULL SAFE AND SECURE TRUSTED GENUINE SARVISE', 'full-cash-payment-call-girls-sarvice-full-safe-and-secure-trusted-genuine-sarvise', '<p><br></p><p><br></p><p><br></p><p><br></p><p><br></p><p><br></p>', 'escorts', 'All over Hyderabad ', '500001', 'hyderabad', 'telangana', 'Banjara hills ', '9587584472', '23', 'susma22@gamil.com', 0, 0, 1, 'publish', '2023-09-30 14:03:46', '2023-09-30 14:03:46'),
(37, 'AD2023-H0000037', 'free', 1, 'DOOR STEP FEMALE ESCORT SERVICE 9324I cal 7O78I IN ALL OVER MUMBAI AVAILABLE', 'door-step-female-escort-service-i-cal-oi-in-all-over-mumbai-available', '<p><br></p>', 'escorts', 'All over Mumbai ', '400001', 'mumbai-central', 'maharashtra', 'Andheri ', '9587584472', '23', 'tarisha22@gamil.com', 1, 1, 1, 'publish', '2023-09-30 14:08:28', '2023-10-26 20:25:20'),
(38, 'AD2023-F0000038', 'free', 1, 'Bangalore NO ADVANCE DIRECT PAYMENT TO Massage Call 9964_090606or WhatsApp me', 'bangalore-no-advance-direct-payment-to-massage-call-or-whatsapp-me', '<p><br></p>', 'massage', 'Kormangla ', '560001', 'bangalore', 'karnataka', 'Bangalore all area ', '9964090606', '23', 'tarisha22@gamil.com', 1, 1, 1, 'publish', '2023-10-02 22:38:13', '2023-10-03 22:06:41'),
(39, 'AD2023-A0000039', 'free', 1, 'HAND TO HAND PAYMENT NO ADVANCE PAYMENT ', 'hand-to-hand-payment-no-advance-payment', '<p>HAND TO HAND CASH NO ADVANCE NO ONLINE PAYMENT 100% Genuine SERVICE AVAILABLE Only cash payment available  Details Pls call Me out call call se<br>Massage girl service genui<br><br></p>', 'massage', 'Kormangla ', '560001', 'bangalore', 'karnataka', 'All area', '9964090606', '23', 'tarisha22@gamil.com', 1, 1, 1, 'publish', '2023-10-02 22:43:49', '2023-10-03 22:06:04'),
(40, 'AD2023-P0000040', 'free', 1, 'No Advance Cash Payment Bengaluru massage Girls', 'no-advance-cash-payment-bengaluru-massage-girls', '<p><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">HELLO GENTLEMAN CALL &amp;WHATSAPP = ONLY GENUINE PERSON DON\'T TIME WASTE GENUINE PERSON ENJOY</span><br></p>', 'massage', 'Kormangla ', '560001', 'bangalore', 'karnataka', 'All Area ', '9964090606', '23', 'tarisha22@gamil.com', 1, 1, 1, 'publish', '2023-10-02 22:48:08', '2023-10-26 20:25:59'),
(41, 'AD2023-C0000041', 'free', 1, 'BANGALORE HOTEL & HOME SERVICES INDEPENDENT GIRLS massage IN BANGALORE TOP CLASS ESCORT SERVICE DOORSTEP AVAILABLE WHATSAPP ME', 'bangalore-hotel-home-services-independent-girls-massage-in-bangalore-top-class-escort-service-doorstep-available-whatsapp-me', '<p><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">Whatsapp BEST massage SERVICE IN/OUT CALL LOW RATE CALL&nbsp; we have a lot of horny call girl in in our team. Who can give massive sexual pleasure to their client\'s. Our high profile massage are not only for sexual pleasure they also give a girl friend like experience. These experienced escort girls are from various cities of India and foreigner girls also available for your hungry needs. It’s all your choice to select the girl as per your desire and we make sure you will enjoy every moment with lots of fun and excitement.</span><br style=\"margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">We offer both Incall and Outcall service available 24x7. We guaranty full satisfaction LOW RATE FELL THE HEAVENLY TOUCH WITH ALL POSITION ....WAIT TO SUCK YOUR BODY</span><br style=\"margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">Our massage profiles</span><br style=\"margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">•College Girls</span><br style=\"margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">•Housewives</span><br style=\"margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">•High Profile Girls</span><br style=\"margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">•Ramp Models</span><br style=\"margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">•Foreigner Girls no</span><br style=\"margin: 0px; padding: 0px; box-sizing: border-box; color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"color: rgb(72, 72, 72); font-family: -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif, &quot;Apple Color Emoji&quot;, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;, &quot;Noto Color Emoji&quot;; font-size: 16px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; display: inline !important; float: none;\">Our massage&nbsp;</span><br></p>', 'massage', 'Kormangla ', '560001', 'bangalore', 'karnataka', 'Bangalore all area ', '9964090606', '23', 'sp3988212@gmail.com', 1, 1, 1, 'publish', '2023-10-02 22:52:15', '2024-02-29 00:29:37');

-- --------------------------------------------------------

--
-- Table structure for table `ads_images`
--

CREATE TABLE `ads_images` (
  `id` int(11) NOT NULL,
  `adId` int(11) NOT NULL,
  `image_url` text NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `ads_images`
--

INSERT INTO `ads_images` (`id`, `adId`, `image_url`, `createdAt`, `updatedAt`) VALUES
(1, 1, '1-watermark-1695183179907-Screenshot_2023-08-24-10-01-35-283_com.linkedin.android.jpg', '2023-09-20 09:43:01', '2023-09-20 09:43:01'),
(2, 2, '2-watermark-1695201729136-IMG_0242.jpeg', '2023-09-20 14:52:09', '2023-09-20 14:52:09'),
(3, 2, '2-watermark-1695201729152-IMG_0241.jpeg', '2023-09-20 14:52:09', '2023-09-20 14:52:09'),
(4, 2, '2-watermark-1695201729160-IMG_0240.jpeg', '2023-09-20 14:52:09', '2023-09-20 14:52:09'),
(5, 3, '3-watermark-1695277984766-IMG-20230921-WA0026.jpg', '2023-09-21 12:03:05', '2023-09-21 12:03:05'),
(6, 3, '3-watermark-1695277984791-IMG-20230921-WA0025.jpg', '2023-09-21 12:03:05', '2023-09-21 12:03:05'),
(7, 3, '3-watermark-1695277984841-IMG-20230921-WA0024.jpg', '2023-09-21 12:03:06', '2023-09-21 12:03:06'),
(8, 3, '3-watermark-1695277984936-IMG-20230921-WA0022.jpg', '2023-09-21 12:03:06', '2023-09-21 12:03:06'),
(9, 4, '4-watermark-1695316296398-IMG_0235.jpeg', '2023-09-21 22:41:38', '2023-09-21 22:41:38'),
(10, 4, '4-watermark-1695316296859-IMG_0236.jpeg', '2023-09-21 22:41:38', '2023-09-21 22:41:38'),
(11, 4, '4-watermark-1695316297154-IMG_0234.jpeg', '2023-09-21 22:41:38', '2023-09-21 22:41:38'),
(12, 4, '4-watermark-1695316297359-IMG_0233.jpeg', '2023-09-21 22:41:39', '2023-09-21 22:41:39'),
(13, 5, '5-watermark-1695316451887-IMG_0229.jpeg', '2023-09-21 22:44:13', '2023-09-21 22:44:13'),
(14, 5, '5-watermark-1695316452564-IMG_0230.jpeg', '2023-09-21 22:44:14', '2023-09-21 22:44:14'),
(15, 5, '5-watermark-1695316453429-IMG_0231.jpeg', '2023-09-21 22:44:14', '2023-09-21 22:44:14'),
(16, 6, '6-watermark-1695316611552-IMG_0233.jpeg', '2023-09-21 22:46:54', '2023-09-21 22:46:54'),
(17, 6, '6-watermark-1695316613031-IMG_0237.jpeg', '2023-09-21 22:46:54', '2023-09-21 22:46:54'),
(18, 6, '6-watermark-1695316613635-IMG_0238.jpeg', '2023-09-21 22:46:54', '2023-09-21 22:46:54'),
(19, 7, '7-watermark-1695316775727-IMG_0234.jpeg', '2023-09-21 22:49:37', '2023-09-21 22:49:37'),
(20, 7, '7-watermark-1695316776045-IMG_0236.jpeg', '2023-09-21 22:49:37', '2023-09-21 22:49:37'),
(21, 7, '7-watermark-1695316776369-IMG_0235.jpeg', '2023-09-21 22:49:37', '2023-09-21 22:49:37'),
(22, 7, '7-watermark-1695316776614-IMG_0233.jpeg', '2023-09-21 22:49:38', '2023-09-21 22:49:38'),
(23, 8, '8-watermark-1695316924547-IMG_0242.jpeg', '2023-09-21 22:52:05', '2023-09-21 22:52:05'),
(24, 8, '8-watermark-1695316924930-IMG_0241.jpeg', '2023-09-21 22:52:06', '2023-09-21 22:52:06'),
(25, 8, '8-watermark-1695316925239-IMG_0240.jpeg', '2023-09-21 22:52:06', '2023-09-21 22:52:06'),
(26, 8, '8-watermark-1695316925514-IMG_0239.jpeg', '2023-09-21 22:52:06', '2023-09-21 22:52:06'),
(27, 9, '9-watermark-1695317030145-IMG_0242.jpeg', '2023-09-21 22:53:52', '2023-09-21 22:53:52'),
(28, 9, '9-watermark-1695317031006-IMG_0241.jpeg', '2023-09-21 22:53:52', '2023-09-21 22:53:52'),
(29, 9, '9-watermark-1695317031370-IMG_0240.jpeg', '2023-09-21 22:53:53', '2023-09-21 22:53:53'),
(30, 9, '9-watermark-1695317031895-IMG_0239.jpeg', '2023-09-21 22:53:53', '2023-09-21 22:53:53'),
(31, 10, '10-watermark-1695317183568-IMG_0234.jpeg', '2023-09-21 22:56:25', '2023-09-21 22:56:25'),
(32, 10, '10-watermark-1695317183801-IMG_0233.jpeg', '2023-09-21 22:56:25', '2023-09-21 22:56:25'),
(33, 10, '10-watermark-1695317184681-IMG_0235.jpeg', '2023-09-21 22:56:25', '2023-09-21 22:56:25'),
(34, 11, '11-watermark-1695317305096-IMG_0236.jpeg', '2023-09-21 22:58:26', '2023-09-21 22:58:26'),
(35, 11, '11-watermark-1695317305671-IMG_0241.jpeg', '2023-09-21 22:58:26', '2023-09-21 22:58:26'),
(36, 11, '11-watermark-1695317306001-IMG_0237.jpeg', '2023-09-21 22:58:26', '2023-09-21 22:58:26'),
(37, 12, '12-watermark-1695328094978-IMG_0339.jpeg', '2023-09-22 01:58:15', '2023-09-22 01:58:15'),
(38, 12, '12-watermark-1695328095030-IMG_0338.jpeg', '2023-09-22 01:58:15', '2023-09-22 01:58:15'),
(39, 12, '12-watermark-1695328095054-IMG_0337.jpeg', '2023-09-22 01:58:15', '2023-09-22 01:58:15'),
(40, 13, '13-watermark-1695328217981-IMG_0336.jpeg', '2023-09-22 02:00:18', '2023-09-22 02:00:18'),
(41, 13, '13-watermark-1695328218025-IMG_0335.jpeg', '2023-09-22 02:00:18', '2023-09-22 02:00:18'),
(42, 13, '13-watermark-1695328218032-IMG_0334.jpeg', '2023-09-22 02:00:18', '2023-09-22 02:00:18'),
(43, 14, '14-watermark-1695328358769-IMG_0333.jpeg', '2023-09-22 02:02:39', '2023-09-22 02:02:39'),
(44, 14, '14-watermark-1695328358814-IMG_0332.jpeg', '2023-09-22 02:02:39', '2023-09-22 02:02:39'),
(45, 14, '14-watermark-1695328358864-IMG_0331.jpeg', '2023-09-22 02:02:39', '2023-09-22 02:02:39'),
(46, 15, '15-watermark-1695328480678-IMG_0330.jpeg', '2023-09-22 02:04:41', '2023-09-22 02:04:41'),
(47, 15, '15-watermark-1695328480739-IMG_0328.jpeg', '2023-09-22 02:04:41', '2023-09-22 02:04:41'),
(48, 16, '16-watermark-1695328637713-IMG_0327.jpeg', '2023-09-22 02:07:18', '2023-09-22 02:07:18'),
(49, 16, '16-watermark-1695328637980-IMG_0326.jpeg', '2023-09-22 02:07:18', '2023-09-22 02:07:18'),
(50, 16, '16-watermark-1695328638279-IMG_0325.jpeg', '2023-09-22 02:07:19', '2023-09-22 02:07:19'),
(51, 17, '17-watermark-1695328750636-IMG_0324.jpeg', '2023-09-22 02:09:11', '2023-09-22 02:09:11'),
(52, 17, '17-watermark-1695328750740-IMG_0323.jpeg', '2023-09-22 02:09:11', '2023-09-22 02:09:11'),
(53, 17, '17-watermark-1695328750940-IMG_0322.jpeg', '2023-09-22 02:09:11', '2023-09-22 02:09:11'),
(54, 18, '18-watermark-1695328874303-IMG_0321.jpeg', '2023-09-22 02:11:14', '2023-09-22 02:11:14'),
(55, 18, '18-watermark-1695328874414-IMG_0320.jpeg', '2023-09-22 02:11:15', '2023-09-22 02:11:15'),
(56, 18, '18-watermark-1695328874534-IMG_0319.jpeg', '2023-09-22 02:11:15', '2023-09-22 02:11:15'),
(57, 19, '19-watermark-1695329009826-IMG_0318.jpeg', '2023-09-22 02:13:30', '2023-09-22 02:13:30'),
(58, 19, '19-watermark-1695329009925-IMG_0317.jpeg', '2023-09-22 02:13:30', '2023-09-22 02:13:30'),
(59, 19, '19-watermark-1695329010000-IMG_0316.jpeg', '2023-09-22 02:13:30', '2023-09-22 02:13:30'),
(60, 20, '20-watermark-1695329176623-IMG_0315.jpeg', '2023-09-22 02:16:17', '2023-09-22 02:16:17'),
(61, 20, '20-watermark-1695329176764-IMG_0313.jpeg', '2023-09-22 02:16:17', '2023-09-22 02:16:17'),
(62, 20, '20-watermark-1695329177019-IMG_0314.jpeg', '2023-09-22 02:16:17', '2023-09-22 02:16:17'),
(63, 21, '21-watermark-1695329297149-IMG_0309.jpeg', '2023-09-22 02:18:17', '2023-09-22 02:18:17'),
(64, 21, '21-watermark-1695329297215-IMG_0308.jpeg', '2023-09-22 02:18:17', '2023-09-22 02:18:17'),
(65, 21, '21-watermark-1695329297290-IMG_0307.jpeg', '2023-09-22 02:18:17', '2023-09-22 02:18:17'),
(66, 22, '22-watermark-1695329422401-IMG_0306.jpeg', '2023-09-22 02:20:22', '2023-09-22 02:20:22'),
(67, 22, '22-watermark-1695329422409-IMG_0305.jpeg', '2023-09-22 02:20:23', '2023-09-22 02:20:23'),
(68, 22, '22-watermark-1695329422494-IMG_0304.jpeg', '2023-09-22 02:20:23', '2023-09-22 02:20:23'),
(69, 23, '23-watermark-1695329589825-IMG_0303.jpeg', '2023-09-22 02:23:10', '2023-09-22 02:23:10'),
(70, 23, '23-watermark-1695329589889-IMG_0302.jpeg', '2023-09-22 02:23:10', '2023-09-22 02:23:10'),
(71, 23, '23-watermark-1695329589919-IMG_0301.jpeg', '2023-09-22 02:23:10', '2023-09-22 02:23:10'),
(72, 24, '24-watermark-1695329731209-IMG_0300.jpeg', '2023-09-22 02:25:31', '2023-09-22 02:25:31'),
(73, 24, '24-watermark-1695329731283-IMG_0299.jpeg', '2023-09-22 02:25:31', '2023-09-22 02:25:31'),
(74, 24, '24-watermark-1695329731333-IMG_0298.jpeg', '2023-09-22 02:25:32', '2023-09-22 02:25:32'),
(75, 25, '25-watermark-1695329895161-IMG_0297.jpeg', '2023-09-22 02:28:15', '2023-09-22 02:28:15'),
(76, 25, '25-watermark-1695329895193-IMG_0296.jpeg', '2023-09-22 02:28:15', '2023-09-22 02:28:15'),
(77, 25, '25-watermark-1695329895272-IMG_0295.jpeg', '2023-09-22 02:28:16', '2023-09-22 02:28:16'),
(78, 26, '26-watermark-1695330026390-IMG_0291.jpeg', '2023-09-22 02:30:26', '2023-09-22 02:30:26'),
(79, 26, '26-watermark-1695330026456-IMG_0290.jpeg', '2023-09-22 02:30:26', '2023-09-22 02:30:26'),
(80, 26, '26-watermark-1695330026496-IMG_0289.jpeg', '2023-09-22 02:30:27', '2023-09-22 02:30:27'),
(81, 27, '27-watermark-1695499755669-depositphotos_68629709-stock-illustration-cash-on-delivery-label-sticker.jpg', '2023-09-24 01:39:17', '2023-09-24 01:39:17'),
(82, 27, '27-watermark-1695499755959-IMG-20230721-WA0043.jpg', '2023-09-24 01:39:17', '2023-09-24 01:39:17'),
(83, 28, '28-watermark-1695499933381-IMG-20230710-WA0003.jpg', '2023-09-24 01:42:14', '2023-09-24 01:42:14'),
(84, 28, '28-watermark-1695499933514-IMG-20230705-WA0080.jpg', '2023-09-24 01:42:15', '2023-09-24 01:42:15'),
(85, 29, '29-watermark-1696059769368-IMG-20230702-WA0006.jpg', '2023-09-30 13:12:50', '2023-09-30 13:12:50'),
(86, 29, '29-watermark-1696059769498-IMG-20230628-WA0032.jpg', '2023-09-30 13:12:51', '2023-09-30 13:12:51'),
(87, 30, '30-watermark-1696059943594-IMG-20230705-WA0077.jpg', '2023-09-30 13:15:45', '2023-09-30 13:15:45'),
(88, 30, '30-watermark-1696059943958-IMG-20230702-WA0008.jpg', '2023-09-30 13:15:45', '2023-09-30 13:15:45'),
(89, 31, '31-watermark-1696060147478-IMG-20230710-WA0002.jpg', '2023-09-30 13:19:08', '2023-09-30 13:19:08'),
(90, 31, '31-watermark-1696060147577-IMG-20230705-WA0067.jpg', '2023-09-30 13:19:08', '2023-09-30 13:19:08'),
(91, 31, '31-watermark-1696060147716-IMG-20230626-WA0003.jpg', '2023-09-30 13:19:09', '2023-09-30 13:19:09'),
(92, 32, '32-watermark-1696060309690-IMG-20230702-WA0006.jpg', '2023-09-30 13:21:51', '2023-09-30 13:21:51'),
(93, 32, '32-watermark-1696060309808-IMG-20230702-WA0008.jpg', '2023-09-30 13:21:51', '2023-09-30 13:21:51'),
(94, 32, '32-watermark-1696060309929-IMG-20230630-WA0030.jpg', '2023-09-30 13:21:52', '2023-09-30 13:21:52'),
(95, 32, '32-watermark-1696060310078-IMG-20230626-WA0003.jpg', '2023-09-30 13:21:52', '2023-09-30 13:21:52'),
(96, 32, '32-watermark-1696060310156-IMG-20230626-WA0021.jpg', '2023-09-30 13:21:53', '2023-09-30 13:21:53'),
(97, 33, '33-watermark-1696060445293-IMG-20230815-WA0057.jpg', '2023-09-30 13:24:06', '2023-09-30 13:24:06'),
(98, 33, '33-watermark-1696060445597-IMG-20230721-WA0044.jpg', '2023-09-30 13:24:07', '2023-09-30 13:24:07'),
(99, 34, '34-watermark-1696062341780-IMG-20230720-WA0006.jpg', '2023-09-30 13:55:43', '2023-09-30 13:55:43'),
(100, 34, '34-watermark-1696062342396-IMG-20230710-WA0006.jpg', '2023-09-30 13:55:44', '2023-09-30 13:55:44'),
(101, 34, '34-watermark-1696062342421-IMG-20230705-WA0079.jpg', '2023-09-30 13:55:44', '2023-09-30 13:55:44'),
(102, 35, '35-watermark-1696062500058-IMG-20230702-WA0006.jpg', '2023-09-30 13:58:21', '2023-09-30 13:58:21'),
(103, 35, '35-watermark-1696062500220-IMG-20230626-WA0003.jpg', '2023-09-30 13:58:21', '2023-09-30 13:58:21'),
(104, 35, '35-watermark-1696062500340-IMG-20230224-WA0011.jpg', '2023-09-30 13:58:22', '2023-09-30 13:58:22'),
(105, 36, '36-watermark-1696062825326-IMG-20230714-WA0014.jpg', '2023-09-30 14:03:46', '2023-09-30 14:03:46'),
(106, 36, '36-watermark-1696062825540-IMG-20230702-WA0006.jpg', '2023-09-30 14:03:47', '2023-09-30 14:03:47'),
(107, 36, '36-watermark-1696062825662-IMG-20230613-WA0000.jpg', '2023-09-30 14:03:48', '2023-09-30 14:03:48'),
(108, 37, '37-watermark-1696063107936-IMG-20230702-WA0006.jpg', '2023-09-30 14:08:29', '2023-09-30 14:08:29'),
(109, 37, '37-watermark-1696063108052-IMG-20230702-WA0008.jpg', '2023-09-30 14:08:29', '2023-09-30 14:08:29'),
(110, 37, '37-watermark-1696063108163-IMG-20230626-WA0003.jpg', '2023-09-30 14:08:30', '2023-09-30 14:08:30'),
(111, 38, '38-watermark-1696266493173-IMG-20230710-WA0002.jpg', '2023-10-02 22:38:13', '2023-10-02 22:38:13'),
(112, 38, '38-watermark-1696266493296-IMG-20230702-WA0008.jpg', '2023-10-02 22:38:14', '2023-10-02 22:38:14'),
(113, 39, '39-watermark-1696266828944-IMG-20230710-WA0003.jpg', '2023-10-02 22:43:49', '2023-10-02 22:43:49'),
(114, 39, '39-watermark-1696266829051-IMG-20230702-WA0008.jpg', '2023-10-02 22:43:49', '2023-10-02 22:43:49'),
(115, 40, '40-watermark-1696267088207-IMG-20230710-WA0005.jpg', '2023-10-02 22:48:09', '2023-10-02 22:48:09'),
(116, 40, '40-watermark-1696267088297-IMG-20230702-WA0006.jpg', '2023-10-02 22:48:09', '2023-10-02 22:48:09'),
(117, 41, '41-watermark-1696267334905-IMG-20230710-WA0005.jpg', '2023-10-02 22:52:15', '2023-10-02 22:52:15'),
(118, 41, '41-watermark-1696267335024-IMG-20230702-WA0006.jpg', '2023-10-02 22:52:16', '2023-10-02 22:52:16'),
(119, 41, '41-watermark-1709145432793-1695277367002-IMG_0239.jpeg', '2024-02-29 00:07:13', '2024-02-29 00:07:13'),
(124, 41, '41-watermark-1709146457365-1694404691608-Screenshot_2023-08-24-11-20-19-259_com.whatsapp.webp', '2024-02-29 00:24:19', '2024-02-29 00:24:19'),
(125, 41, '41-watermark-1709146777020-ashish.webp', '2024-02-29 00:29:37', '2024-02-29 00:29:37'),
(126, 11, '11-watermark-1709147019031-ashish.webp', '2024-02-29 00:33:39', '2024-02-29 00:33:39');

-- --------------------------------------------------------

--
-- Table structure for table `ads_posts`
--

CREATE TABLE `ads_posts` (
  `id` int(11) NOT NULL,
  `adId` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `startDateTIme` datetime NOT NULL,
  `endDateTIme` datetime NOT NULL,
  `paidStatus` tinyint(4) NOT NULL DEFAULT 0,
  `is_admin` tinyint(4) NOT NULL DEFAULT 0,
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `updatedAt` timestamp NOT NULL DEFAULT '0000-00-00 00:00:00'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `ads_posts`
--

INSERT INTO `ads_posts` (`id`, `adId`, `userId`, `startDateTIme`, `endDateTIme`, `paidStatus`, `is_admin`, `createdAt`, `updatedAt`) VALUES
(1, 2, 1, '2023-09-20 14:51:00', '2024-10-20 14:52:00', 1, 0, '2023-10-26 15:32:17', '2023-09-20 09:22:09'),
(2, 3, 1, '2023-09-21 12:02:00', '2024-10-21 12:03:00', 1, 0, '2023-10-26 15:32:17', '2023-09-21 06:33:06'),
(3, 4, 1, '2023-09-21 22:41:00', '2024-10-21 22:41:00', 1, 0, '2023-10-26 15:32:17', '2023-09-21 17:11:39'),
(4, 5, 1, '2023-09-21 22:44:00', '2024-10-21 22:44:00', 1, 0, '2023-10-26 15:32:17', '2023-09-21 17:14:14'),
(5, 6, 1, '2023-09-21 22:46:00', '2024-10-21 22:46:00', 1, 0, '2023-10-26 15:32:17', '2023-09-21 17:16:54'),
(6, 7, 1, '2023-09-21 22:49:00', '2024-10-21 22:49:00', 1, 0, '2023-10-26 15:32:18', '2023-09-21 17:19:38'),
(7, 8, 1, '2023-09-21 22:51:00', '2024-10-21 22:51:00', 1, 0, '2023-10-26 15:32:18', '2023-09-21 17:22:06'),
(8, 9, 1, '2023-09-21 22:53:00', '2024-10-21 22:53:00', 1, 0, '2023-10-26 15:32:18', '2023-09-21 17:23:53'),
(9, 10, 1, '2023-09-21 22:56:00', '2024-10-21 22:56:00', 1, 0, '2023-10-26 15:32:18', '2023-09-21 17:26:25'),
(10, 11, 1, '2023-09-21 22:58:00', '2024-10-21 22:58:00', 1, 0, '2023-10-26 15:32:18', '2023-09-21 17:28:26'),
(11, 12, 1, '2023-09-22 01:57:00', '2024-11-22 01:57:00', 1, 0, '2023-10-26 15:32:18', '2023-09-21 20:28:16'),
(12, 13, 1, '2023-09-22 02:00:00', '2024-10-22 02:00:00', 1, 0, '2023-10-26 15:32:19', '2023-09-21 20:30:18'),
(13, 14, 1, '2023-09-22 02:02:00', '2024-10-22 02:02:00', 1, 0, '2023-10-26 15:32:19', '2023-09-21 20:32:39'),
(14, 15, 1, '2023-09-22 02:04:00', '2024-10-22 02:04:00', 1, 0, '2023-10-26 15:32:19', '2023-09-21 20:34:41'),
(15, 16, 1, '2023-09-22 02:07:00', '2024-10-22 02:07:00', 1, 0, '2023-10-26 15:32:19', '2023-09-21 20:37:19'),
(16, 17, 1, '2023-09-22 02:09:00', '2024-10-22 02:09:00', 1, 0, '2023-10-26 15:32:19', '2023-09-21 20:39:11'),
(17, 18, 1, '2023-09-22 02:09:00', '2024-10-22 02:09:00', 1, 0, '2023-10-26 15:32:19', '2023-09-21 20:41:15'),
(18, 19, 1, '2023-09-22 02:13:00', '2024-10-22 02:13:00', 1, 0, '2023-10-26 15:32:19', '2023-09-21 20:43:30'),
(19, 20, 1, '2023-09-22 02:16:00', '2024-11-22 02:16:00', 1, 0, '2023-10-26 15:32:20', '2023-09-21 20:46:17'),
(20, 21, 1, '2023-09-22 02:16:00', '2024-10-22 02:16:00', 1, 0, '2023-10-26 15:32:20', '2023-09-21 20:48:17'),
(21, 22, 1, '2023-09-22 02:19:00', '2024-10-22 02:19:00', 1, 0, '2023-10-26 15:32:22', '2023-09-21 20:50:23'),
(22, 23, 1, '2023-09-22 02:21:00', '2024-10-22 02:21:00', 1, 0, '2023-10-26 15:32:22', '2023-09-21 20:53:10'),
(23, 24, 1, '2023-09-22 02:23:00', '2024-10-22 02:23:00', 1, 0, '2023-10-26 15:32:22', '2023-09-21 20:55:32'),
(24, 25, 1, '2023-09-22 02:26:00', '2024-10-22 02:26:00', 1, 0, '2023-10-26 15:32:22', '2023-09-21 20:58:16'),
(25, 26, 1, '2023-09-22 02:29:00', '2024-10-22 02:29:00', 1, 0, '2023-10-26 15:32:22', '2023-09-21 21:00:27'),
(26, 27, 1, '2023-09-24 01:38:00', '2024-10-24 01:39:00', 1, 0, '2023-10-26 15:32:21', '2023-09-23 20:09:17'),
(27, 28, 1, '2023-09-24 01:41:00', '2024-10-24 01:42:00', 1, 0, '2023-10-26 15:32:21', '2023-09-23 20:12:15'),
(28, 29, 1, '2023-09-30 13:12:00', '2024-10-30 13:12:00', 1, 0, '2023-10-26 15:32:21', '2023-09-30 07:42:51'),
(29, 30, 1, '2023-09-30 13:14:00', '2024-11-30 13:14:00', 1, 0, '2023-10-26 15:32:21', '2023-09-30 07:45:45'),
(30, 31, 1, '2023-09-30 13:19:00', '2024-10-30 13:19:00', 1, 0, '2023-10-26 15:32:21', '2023-09-30 07:49:09'),
(31, 32, 1, '2023-09-30 13:21:00', '2024-10-30 13:21:00', 1, 0, '2023-10-26 15:32:21', '2023-09-30 07:51:53'),
(32, 33, 1, '2023-09-30 13:23:00', '2024-10-30 13:23:00', 1, 0, '2023-10-26 15:32:21', '2023-09-30 07:54:07'),
(33, 34, 1, '2023-09-30 13:55:00', '2024-10-30 13:55:00', 1, 0, '2023-10-26 15:32:20', '2023-09-30 08:25:44'),
(34, 35, 1, '2023-09-30 13:58:00', '2024-10-30 13:58:00', 1, 0, '2023-10-26 15:32:20', '2023-09-30 08:28:22'),
(35, 36, 1, '2023-09-30 14:01:00', '2024-10-30 14:01:00', 1, 0, '2023-10-26 15:32:20', '2023-09-30 08:33:48'),
(36, 37, 1, '2023-09-30 14:06:00', '2024-10-30 14:06:00', 1, 0, '2023-10-26 15:32:20', '2023-09-30 08:38:30'),
(37, 38, 1, '2023-10-02 22:38:00', '2023-11-02 22:38:00', 1, 0, '2023-10-02 17:08:14', '2023-10-02 17:08:14'),
(38, 39, 1, '2023-10-02 22:42:00', '2023-11-02 22:42:00', 1, 0, '2023-10-02 17:13:49', '2023-10-02 17:13:49'),
(39, 40, 1, '2023-10-02 22:46:00', '2023-11-02 22:46:00', 1, 0, '2023-10-02 17:18:09', '2023-10-02 17:18:09'),
(40, 41, 1, '2023-10-02 22:52:00', '2023-11-02 22:52:00', 1, 0, '2023-10-02 17:22:16', '2023-10-02 17:22:16');

-- --------------------------------------------------------

--
-- Table structure for table `ads_timings`
--

CREATE TABLE `ads_timings` (
  `id` int(11) NOT NULL,
  `adId` int(11) NOT NULL,
  `timingId` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `ads_timings`
--

INSERT INTO `ads_timings` (`id`, `adId`, `timingId`, `createdAt`, `updatedAt`) VALUES
(1, 1, 1, '2023-09-20 09:43:01', '2023-09-20 09:43:01'),
(2, 1, 2, '2023-09-20 09:43:01', '2023-09-20 09:43:01'),
(3, 1, 3, '2023-09-20 09:43:01', '2023-09-20 09:43:01'),
(4, 1, 4, '2023-09-20 09:43:01', '2023-09-20 09:43:01');

-- --------------------------------------------------------

--
-- Table structure for table `banners`
--

CREATE TABLE `banners` (
  `id` int(11) NOT NULL,
  `title` text NOT NULL,
  `image` text NOT NULL,
  `status` tinyint(4) NOT NULL DEFAULT 1,
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp(),
  `createdAt` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `banners`
--

INSERT INTO `banners` (`id`, `title`, `image`, `status`, `updatedAt`, `createdAt`) VALUES
(1, 'Test Banner', '1689501869726-Untitled1.jpg', 1, '2023-07-16 15:34:29', '2023-07-16 10:41:54'),
(2, 'sad', '1689504487986-banner1.jpg', 1, '2023-07-16 16:18:08', '2023-07-16 11:20:31');

-- --------------------------------------------------------

--
-- Table structure for table `cities`
--

CREATE TABLE `cities` (
  `id` int(11) NOT NULL,
  `name` text NOT NULL,
  `slug` text NOT NULL,
  `descriptions` longtext NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `cities`
--

INSERT INTO `cities` (`id`, `name`, `slug`, `descriptions`, `createdAt`, `updatedAt`) VALUES
(1, 'Ahmedabad', 'ahmedabad', '<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Call\n            Girl Service in Ahmedabad</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Ahmedabad, the\n        largest city in the state of Gujarat, is known as a hub of business and culture\n        in India. With its rich heritage, vibrant festivals, and bustling markets, the\n        city attracts visitors from all over the world. However, if you are looking for\n        some companionship while exploring this beautiful city, then our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">escort\n                service Ahmedabad</span></strong>&nbsp;is the perfect solution for you.</span></p>\n\n\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Why Choose\n                Our Call Girl Service in Ahmedabad?</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Every customer\n        has various wants and preferences, and we at our call girl service in Ahmedabad\n        are aware of this. To meet all of your needs, we offer a varied team of call\n        girls. To make sure that our clients have the greatest possible experience with\n        them, we have carefully chosen our call girls based on their personality,\n        physical attributes, and skill set.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;In addition,\n        our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call\n                girl in Ahmedabad</span></strong>&nbsp;are pleasant, intellectual,\n        well-educated, and stunning. Their exceptional communication abilities and\n        broad subject knowledge make them an ideal collaborator for any social or\n        professional gathering. Our call girls are excellent guides for anyone who\n        wishes to learn more about the area since they are well-versed in the local way\n        of life.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">What Sets Us\n                Apart?</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Although\n        Ahmedabad is home to several call girl services, we take pleasure in being\n        among the most respectable and trustworthy companies in the area. What makes us\n        unique from others is our emphasis on both client happiness and safety. To\n        protect our customers and call girls\' privacy and safety, we have put stringent\n        policies and procedures in place. Additionally, we uphold total secrecy, and we\n        safeguard all of your personal data.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We know that\n        our clients value confidentiality above all else, which is why our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call girl\n                Ahmedabad</span></strong>&nbsp;are taught to act discretely and professionally.\n        Depending on the requirements of our clients, we offer both in-call and\n        out-of-hours services, which are accessible around-the-clock. Both short-term\n        and long-term reservations—such as weekend vacations or foreign travel—are\n        accepted for our call girls.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Services\n                Offered</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;To meet all of\n        your demands, our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Ahmedabad call girl</span></strong>&nbsp;service provides a\n        variety of services. Our call ladies can offer you the finest experience\n        whether you\'re searching for someone to go on a romantic date, a business trip,\n        or a social gathering. In addition to providing company, our call girls may\n        provide massages and role-playing.</span></p>\n\n\n\n<p><span style=\"font-size: 15px; line-height: 115%; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our call girl service in Ahmedabad is the perfect choice for those\n    looking for a memorable and enjoyable experience in the city. With our\n    beautiful and sophisticated call girls, personalized services, and commitment\n    to customer satisfaction and safety, we have established ourselves as one of\n    the leading call girl agencies in Ahmedabad. So, if you are visiting this\n    beautiful city and in need of some companionship, do give us a call, and we\n    will ensure that your time in Ahmedabad is nothing short of extraordinary.</span></p>', '2024-01-11 01:09:11', '2024-01-11 01:09:11'),
(2, 'Jaipur', 'jaipur', '<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Call\n            Girl Service in Jaipur</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Jaipur, also known\n        as the Pink City, is the capital and largest city of the state of Rajasthan in\n        India. Jaipur’s royal charm and warm hospitality make it a must-visit\n        destination for travelers from all over the world. If you are looking for\n        an&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">escort\n                service Jaipur</span></strong>, we are here to help you out!</span></p>\n\n\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Why Choose\n                Our Call Girl Service in Jaipur?</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Being in a\n        city that is always changing, loneliness and feeling overwhelmed are\n        commonplace in Jaipur. Our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Jaipur call girl</span></strong>&nbsp;service might provide a\n        much-needed diversion from the boring routine in these kinds of circumstances.\n        We take great pleasure in offering outstanding services and guaranteeing total\n        client satisfaction. Here are a few reasons why our call girl service in Jaipur\n        stands out from the rest.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">1. Variety of\n                Options</span></strong>: We understand that every individual has different\n        preferences when it comes to companionship. Hence, we offer a variety of\n        options to choose from, ranging from different age groups, body types, and\n        special skills. This ensures that each client can find their perfect match.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">2. Trained\n                Professionals:</span></strong>&nbsp;In addition to being gorgeous, our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call girl\n                Jaipur</span></strong>&nbsp;are also skilled and knowledgeable. They can have\n        discussions on a wide range of subjects and are well-versed in manners. This\n        guarantees their ability to meet the requirements of our wide range of clients.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">3. Discreet\n                and Confidential:</span></strong>&nbsp;We are aware of how important privacy is\n        to our clients. We guarantee the confidentiality of all client information and\n        offer our services in a fully discrete manner. Our goal is to provide a\n        worry-free, safe atmosphere so that our clients may enjoy themselves.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">4. Affordable\n                Prices:</span></strong>&nbsp;Our Jaipur call girl service provides our clients\n        with affordable and competitive rates. We think that everyone should be able to\n        enjoy companionship without having to worry about money.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">How to Avail\n                Our Services?</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Using\n        our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call\n                girl in Jaipur</span></strong>&nbsp;service is an easy and hassle-free\n        procedure. To schedule a service, clients can give us a call or go to our\n        website. Our committed team of employees is on hand 24 hours a day to help\n        clients with bookings and inquiries. Additionally, our clients may indicate\n        their preferences, and we will make sure to pair them with the ideal companion.</span></p>\n\n\n\n<p><span style=\"font-size: 15px; line-height: 115%; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;With our professional and discreet services, we aim to provide our\n    clients with a memorable experience that they can cherish. So, the next time\n    you find yourself in Jaipur, don\'t hesitate to give our call girl service a try\n    and indulge in a luxurious experience like never before.</span></p>', '2024-01-11 01:09:50', '2024-01-11 01:09:50'),
(3, 'Udaipur', 'udaipur', '<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Call\n            Girl Service in Udaipur&nbsp;</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Udaipur, the city of\n        lakes and palaces, is also known for its vibrant nightlife and entertainment\n        scene. And what better way to add some excitement to your evenings than by\n        spending time with a beautiful and charming call girl in Udaipur? Our call girl\n        service in Udaipur is here to provide you with the ultimate companionship\n        experience that you have been looking for.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Introducing\n            Our Call Girl Service in Udaipur</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Udaipur call\n                girl</span></strong>&nbsp;service is a reputed, long-running company that has\n        been offering first rate companionship services for many years. Our wide range\n        of call girls comes from all throughout India, and they were carefully chosen\n        for their intellect, charisma, and attractiveness. Every time a client chooses\n        to spend time with one of our call girls, we want to make sure they have an\n        enjoyable and memorable encounter.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Variety\n            of Call Girls to Choose From</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Our wide selection\n        of call girls is one of the main features that sets our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">escort\n                service Udaipur</span></strong>&nbsp;apart from the competition. We make sure\n        to have something for everyone by offering a wide variety of females from all\n        age groups, races, and origins. We have you covered whether you choose a\n        youthful, flirtatious call girl or a mature, intelligent one.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Discreet and\n                Professional Services</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We at our\n        Udaipur call girl service know how important discretion and privacy are. We\n        respect the confidence that our clients entrust to us, and we always ensure\n        that their information is kept private. Additionally, our call girls receive\n        training on how to behave professionally and respect the limits that our\n        clients have established. We promise each and every one of our clients a\n        confidential and safe encounter.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Customized\n            Packages for Every Budget</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We think that\n        everyone should be able to enjoy the pleasure of hanging out with a\n        stunning&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call\n                girl Udaipur</span></strong>. We provide specialized solutions to accommodate\n        all budgets because of this. Our clients receive the most value for their money\n        since we have low pricing and don\'t believe in hidden fees.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Easy\n            Booking Process</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We are aware\n        that our clients have hectic schedules and do not have the time to deal with a\n        difficult booking procedure. For this reason, we have designed a\n        straightforward and hassle-free booking process. You may schedule an\n        appointment by calling us or using our website, and we will handle the rest.\n        Our team is here to help you with any questions or issues you may have 24/7.</span></p>\n\n\n\n<p><span style=\"font-size: 15px; line-height: 115%; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our call girl service in Udaipur is your go-to destination for a\n    memorable and pleasurable experience. We offer a diverse selection of call\n    girls, professional and discreet services, customized packages, and an easy\n    booking process.</span></p>', '2024-01-11 01:10:37', '2024-01-11 01:10:37'),
(4, 'Bangalore', 'bangalore', '<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Call\n            Girl Services in Bangalore</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Bangalore, the\n        bustling capital of Karnataka, is a city boasting of a booming IT industry and\n        vibrant nightlife. With an influx of people from all over the country and\n        beyond, the demand for quality entertainment and companionship has been on the\n        rise. In the midst of a fast-paced lifestyle, people often find themselves\n        struggling to balance work and personal life. This is where our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">escort\n                service Bangalore</span></strong>&nbsp;comes to the rescue. We provide\n        exceptional and discreet service, catering to the diverse needs of our clients.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">A Wide Array\n                of Choices</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We recognize\n        that everyone\'s choices for friendship are unique. We provide a wide selection\n        of gorgeous, endearing, and skilled&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call girl Bangalore</span></strong>&nbsp;as a result. We can\n        arrange a classy dinner date or an exciting night out, depending on your\n        preferences. Our call girls come from a variety of backgrounds and are\n        carefully chosen to make sure that they have the correct demeanor and attitude\n        to put you at ease in addition to being physically attractive.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Professionalism\n                and Discretion</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">At our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call girl in\n                Bangalore</span></strong>&nbsp;service, secrecy and professionalism are our top\n        priorities. To guarantee the privacy of your personal and private information,\n        our staff goes above and beyond. You may be confident that your privacy is our\n        first priority as soon as you get in touch with us. Our goal is to give our\n        clients a smooth, trouble-free experience.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Tailored to\n                Your Needs</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Bangalore\n                call girl</span></strong>&nbsp;services go beyond simple companionship. We aim\n        to satisfy each and every one of our clients since we recognize that they have\n        different demands and preferences. Our call girls are skilled at providing a\n        customized experience and attending to every little thing to make sure you have\n        a great time.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Safety First</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Many people\n        have primary concerns about safety when it comes to call girl services. We are\n        extremely concerned about our clients\' and call girls\' safety. Our call girls\n        must pass rigorous screening processes to guarantee that they are both physically\n        and psychologically healthy and that they are not engaged in any illicit\n        activity.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Client\n                Reviews</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">We think that our\n        clients\' testimonials are the greatest indicator of the caliber of our work.\n        Numerous good testimonials from our delighted clients have been sent to us;\n        they have appreciated our professionalism, promptness, and the wonderful time\n        they had with our call girls. In order to surpass our clients\' expectations, we\n        continually work to enhance our services and take all consumer input carefully.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our call girl\n        service in Bangalore is not just about providing companionship, but it is an\n        experience in itself. We take pride in our professionalism, discretion, and\n        dedication to tailoring our services to meet the diverse needs of our clients.\n        So the next time you\'re in Bangalore and in need of some quality entertainment\n        and companionship, do not hesitate to contact us for an unforgettable\n        experience.</span></p>', '2024-01-11 01:13:12', '2024-01-11 01:13:12'),
(5, 'Mumbai', 'mumbai', '<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Call\n            Girl Service in Mumbai</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Mumbai, the city of\n        dreams, is home to millions of people from all over the country. With its\n        bustling business centers, vibrant nightlife, and diverse culture, it is no\n        surprise that Mumbai is also a hub for the escort industry. Our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">escort\n                service Mumbai&nbsp;</span></strong>aims to provide a safe and discreet\n        platform for individuals to explore their desires and fulfill their fantasies.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Variety of\n                Services Offered</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We are aware\n        that every person has particular preferences and likes of their own. To meet\n        the various demands of our clients, our agency provides a broad variety of\n        services. We provide something for everyone, whether it\'s a crazy night out or\n        a quiet dinner date. Our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Mumbai call girl</span></strong>&nbsp;are skilled in offering a\n        variety of services, including BDSM and role-playing, to make sure that our\n        clients have a memorable time.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Professional\n                and Discreet Service</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Privacy is one\n        of the primary worries of those who choose escort services. We have stringent\n        procedures in place to guarantee total anonymity since we take the privacy of\n        our clients extremely seriously. Our call girls are taught to always present\n        themselves in a discrete and professional manner.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Highly\n                Skilled and Trained Call Girls</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We only\n        recruit girls who are not only attractive but also smart, polite, and\n        well-groomed due to our stringent selection procedure. To improve their\n        abilities and guarantee that they give our clients the finest service possible,\n        our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call\n                girl Mumbai</span></strong>&nbsp;go through frequent training.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Safety First</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We are aware\n        that our clients\' first concern is safety. For this reason, we have strict\n        safety precautions in place to guarantee the security of both our clients\n        and&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call\n                girl in Mumbai</span></strong>. Our girls are expected to adhere to stringent\n        cleanliness guidelines and get routine health examinations. In addition, we\n        make sure that all of our clients are vetted before confirming any\n        reservations. This offers our clients piece of mind in addition to guaranteeing\n        the safety of our call girls.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Transparent\n                Pricing</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Our rates are\n        competitive and based on the services requested and the duration of the\n        booking. We do not have any hidden charges, and our clients are only expected\n        to pay for the services they have availed. We also offer customizable packages\n        for clients who have specific requirements.</span></p>\n\n\n\n<p><span style=\"font-size: 15px; line-height: 115%; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our call girl service in Mumbai is dedicated to providing a safe,\n    discreet, and enjoyable experience for our clients. We take great pride in our\n    professional and well-trained call girls, who go above and beyond to ensure that\n    our clients have a memorable time.</span></p>', '2024-01-11 01:14:44', '2024-01-11 01:14:44'),
(6, 'Pune', 'pune', '<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Call\n            girl Service in Pune</span></strong></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Pune is a bustling\n        city in Maharashtra that is home to numerous educational institutes and\n        corporate offices. With a cosmopolitan culture and a thriving nightlife, Pune\n        has become a popular destination for tourists and business travelers alike. To\n        cater to their needs and desires, the city offers a range of&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Pune call\n                girl</span></strong>&nbsp;services to make their stay in Pune a memorable one.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">About Our\n                Call girl Service in Pune</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;For many\n        years, our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Pune escort service</span></strong>&nbsp;has been a reputable and well-established\n        business offering top-notch services to the city. We work hard to give our\n        valued clients the greatest experience possible, taking into account their\n        requirements and preferences. Beautiful and gifted young ladies who are\n        committed to giving our clients the best services possible make up our team.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Variety of\n                Call girls to Choose From</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We provide a\n        large selection of call girls at our Pune call girl service. We offer the ideal\n        partner for any occasion, whether you\'re looking for a nice night in, a night\n        out, or a romantic date. Our call girls are educated to meet the specific\n        demands of our clients and range in style from sassy and seductive to elegant\n        and refined. </span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Privacy and\n                Confidentiality Guaranteed</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Regarding our\n        clients, we recognize the value of confidentiality and privacy. For this\n        reason, we guarantee our clients total confidentiality and privacy when using\n        our call girl service in Pune. All of your personal information is kept\n        completely private, and our call girls are taught to always act discretely and\n        professionally.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Affordable Pricing</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We think that\n        great quality and luxury shouldn\'t be prohibitively expensive. For this reason,\n        the cost of our services is reasonable at our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call girl in\n                Pune</span></strong>&nbsp;service. To accommodate our clients\' varied demands\n        and budgets, we provide a variety of packages. In order to further increase our\n        clients\' accessibility to our services, we occasionally provide exclusive\n        discounts and deals.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Safety and\n                Well-Being of Our Clients</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We place the highest\n        priority on our client\'s safety and well-being. Our call girls get routine\n        health examinations, and we make sure they adhere to all safety protocols.</span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Client\n                Satisfaction is Our Priority</span></strong></span></p>\n\n\n\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our primary\n        focus at our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call girl Pune</span></strong>&nbsp;service is making sure our\n        clients are satisfied. To make sure that our clients have a wonderful and\n        fulfilling experience with us, we go above and beyond. We consider client\n        comments seriously and work hard to make improvements to our services so they\n        live up to our standards.</span></p>\n\n\n\n<p><span style=\"font-size: 15px; line-height: 115%; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our call girl service in Pune is the perfect choice for anyone\n    looking for a high-quality and enjoyable experience in the city. With our\n    gorgeous and talented call girls, affordable pricing, and professional\n    approach, we guarantee our clients an unforgettable experience that will leave\n    them wanting more.</span></p>', '2024-01-11 01:16:35', '2024-01-11 01:16:35');

-- --------------------------------------------------------

--
-- Table structure for table `contact_us`
--

CREATE TABLE `contact_us` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `subject` text NOT NULL,
  `message` longtext NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `contact_us`
--

INSERT INTO `contact_us` (`id`, `name`, `email`, `subject`, `message`, `createdAt`, `updatedAt`) VALUES
(1, 'Ashsih Sharma', 'ashish.sharma@yopmail.com', 'Test Subject', 'Test Subject Test SubjectTest SubjectTest SubjectTest SubjectTest SubjectTest SubjectTest Subject', '2023-09-18 23:56:07', '2023-09-18 23:56:07');

-- --------------------------------------------------------

--
-- Table structure for table `credits`
--

CREATE TABLE `credits` (
  `id` int(11) NOT NULL,
  `total_credits` int(11) NOT NULL,
  `current_credits` int(11) NOT NULL,
  `free_credits` int(11) NOT NULL,
  `price` double(10,2) NOT NULL,
  `discount_price` double(10,2) NOT NULL,
  `discount_percent` varchar(11) NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 0,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `credits`
--

INSERT INTO `credits` (`id`, `total_credits`, `current_credits`, `free_credits`, `price`, `discount_price`, `discount_percent`, `status`, `createdAt`, `updatedAt`) VALUES
(1, 11, 10, 1, 118.00, 20.00, '83', 2, '2023-08-18 21:40:53', '2023-09-02 22:24:59');

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` int(11) NOT NULL,
  `title` text NOT NULL,
  `short_description` longtext DEFAULT NULL,
  `long_description` longtext DEFAULT NULL,
  `slug` text NOT NULL,
  `image` text DEFAULT NULL,
  `event_date` date DEFAULT NULL,
  `event_start_time` text DEFAULT NULL,
  `event_end_time` text DEFAULT NULL,
  `event_address` text DEFAULT NULL,
  `event_facebook_url` text DEFAULT NULL,
  `event_instagram_url` text DEFAULT NULL,
  `event_twitter_url` text DEFAULT NULL,
  `status` tinyint(4) NOT NULL,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `events`
--

INSERT INTO `events` (`id`, `title`, `short_description`, `long_description`, `slug`, `image`, `event_date`, `event_start_time`, `event_end_time`, `event_address`, `event_facebook_url`, `event_instagram_url`, `event_twitter_url`, `status`, `createdAt`, `updatedAt`) VALUES
(1, '33rd Annual Conference & Exhibition on Non-Destructive Evaluation (NDE 2023)', 'The Annual Conference of Indian Society for Non-Destructive Testing (ISNT), the Official Technical Society for NDT/NDE in India, NDE 2023, is organised every year', '<p>The world of search engine optimization is complex and ever-changing, but you can easily understand the basics, and even a small amount of SEO knowledge can make a big difference. Free SEO education is also widely available on the web, including in guides like this! (Woohoo!) This guide is designed to describe all major aspects of SEO, from finding the terms and phrases (keywords) that can generate qualified traffic to your website, to making your site friendly to search engines, to building links and marketing the unique value of your site.Etiam pharetra erat sed fermentum feugiat velit mauris egestas quam ut erat justo.</p>\r\n<br><br><br>\r\n<p>Fusce eleifend donec sapien sed phase lusa pellentesque lacus.Vivamus lorem arcu semper duiac. Cras ornare arcu avamus nda leo Etiam ind arcu. Morbi justo mauris tempus pharetra interdum at congue semper purus. Lorem ipsum dolor sit.The world of search engine optimization is complex and ever-changing, but you can easily understand the basics.</p><br><br>\r\n<p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing.</p>\r\n<br><br>\r\n<br><br>', '33rd-annual-conference-and-exhibition-on-non-destructive-evaluation-nde-2023', 'evn-img-1.jpg', '2023-07-23', '4:00 pm', '6:00 pm', 'Pune, India', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', 1, '2023-07-20 23:49:57', '2023-07-20 23:49:57'),
(2, '33rd Annual Conference & Exhibition on Non-Destructive Evaluation (NDE 2023)', 'The Annual Conference of Indian Society for Non-Destructive Testing (ISNT), the Official Technical Society for NDT/NDE in India, NDE 2023, is organised every year', '<p>The world of search engine optimization is complex and ever-changing, but you can easily understand the basics, and even a small amount of SEO knowledge can make a big difference. Free SEO education is also widely available on the web, including in guides like this! (Woohoo!) This guide is designed to describe all major aspects of SEO, from finding the terms and phrases (keywords) that can generate qualified traffic to your website, to making your site friendly to search engines, to building links and marketing the unique value of your site.Etiam pharetra erat sed fermentum feugiat velit mauris egestas quam ut erat justo.</p>\r\n<br><br><br>\r\n<p>Fusce eleifend donec sapien sed phase lusa pellentesque lacus.Vivamus lorem arcu semper duiac. Cras ornare arcu avamus nda leo Etiam ind arcu. Morbi justo mauris tempus pharetra interdum at congue semper purus. Lorem ipsum dolor sit.The world of search engine optimization is complex and ever-changing, but you can easily understand the basics.</p><br><br>\r\n<p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing.</p>\r\n<br><br>\r\n<br><br>', '33rd-annual-conference-and-exhibition-on-non-destructive-evaluation-nde-2023', 'evn-img-2.jpg', '2023-07-23', '4:00 pm', '6:00 pm', 'Pune, India', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', 1, '2023-07-20 23:49:57', '2023-07-20 23:49:57'),
(3, '33rd Annual Conference & Exhibition on Non-Destructive Evaluation (NDE 2023)', 'The Annual Conference of Indian Society for Non-Destructive Testing (ISNT), the Official Technical Society for NDT/NDE in India, NDE 2023, is organised every year', '<p>The world of search engine optimization is complex and ever-changing, but you can easily understand the basics, and even a small amount of SEO knowledge can make a big difference. Free SEO education is also widely available on the web, including in guides like this! (Woohoo!) This guide is designed to describe all major aspects of SEO, from finding the terms and phrases (keywords) that can generate qualified traffic to your website, to making your site friendly to search engines, to building links and marketing the unique value of your site.Etiam pharetra erat sed fermentum feugiat velit mauris egestas quam ut erat justo.</p>\r\n<br><br><br>\r\n<p>Fusce eleifend donec sapien sed phase lusa pellentesque lacus.Vivamus lorem arcu semper duiac. Cras ornare arcu avamus nda leo Etiam ind arcu. Morbi justo mauris tempus pharetra interdum at congue semper purus. Lorem ipsum dolor sit.The world of search engine optimization is complex and ever-changing, but you can easily understand the basics.</p><br><br>\r\n<p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing.</p>\r\n<br><br>\r\n<br><br>', '33rd-annual-conference-and-exhibition-on-non-destructive-evaluation-nde-2023', 'evn-img-3.jpg', '2023-07-23', '4:00 pm', '6:00 pm', 'Pune, India', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', 1, '2023-07-20 23:49:57', '2023-07-20 23:49:57'),
(4, '33rd Annual Conference & Exhibition on Non-Destructive Evaluation (NDE 2023)', 'The Annual Conference of Indian Society for Non-Destructive Testing (ISNT), the Official Technical Society for NDT/NDE in India, NDE 2023, is organised every year', '<p>The world of search engine optimization is complex and ever-changing, but you can easily understand the basics, and even a small amount of SEO knowledge can make a big difference. Free SEO education is also widely available on the web, including in guides like this! (Woohoo!) This guide is designed to describe all major aspects of SEO, from finding the terms and phrases (keywords) that can generate qualified traffic to your website, to making your site friendly to search engines, to building links and marketing the unique value of your site.Etiam pharetra erat sed fermentum feugiat velit mauris egestas quam ut erat justo.</p>\r\n<br><br><br>\r\n<p>Fusce eleifend donec sapien sed phase lusa pellentesque lacus.Vivamus lorem arcu semper duiac. Cras ornare arcu avamus nda leo Etiam ind arcu. Morbi justo mauris tempus pharetra interdum at congue semper purus. Lorem ipsum dolor sit.The world of search engine optimization is complex and ever-changing, but you can easily understand the basics.</p><br><br>\r\n<p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing.</p>\r\n<br><br>\r\n<br><br>', '33rd-annual-conference-and-exhibition-on-non-destructive-evaluation-nde-2023', 'evn-img-4.jpg', '2023-07-23', '4:00 pm', '6:00 pm', 'Pune, India', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', 1, '2023-07-20 23:49:57', '2023-07-20 23:49:57'),
(5, '33rd Annual Conference & Exhibition on Non-Destructive Evaluation (NDE 2023)', 'The Annual Conference of Indian Society for Non-Destructive Testing (ISNT), the Official Technical Society for NDT/NDE in India, NDE 2023, is organised every year', '<p>The world of search engine optimization is complex and ever-changing, but you can easily understand the basics, and even a small amount of SEO knowledge can make a big difference. Free SEO education is also widely available on the web, including in guides like this! (Woohoo!) This guide is designed to describe all major aspects of SEO, from finding the terms and phrases (keywords) that can generate qualified traffic to your website, to making your site friendly to search engines, to building links and marketing the unique value of your site.Etiam pharetra erat sed fermentum feugiat velit mauris egestas quam ut erat justo.</p>\r\n<br><br><br>\r\n<p>Fusce eleifend donec sapien sed phase lusa pellentesque lacus.Vivamus lorem arcu semper duiac. Cras ornare arcu avamus nda leo Etiam ind arcu. Morbi justo mauris tempus pharetra interdum at congue semper purus. Lorem ipsum dolor sit.The world of search engine optimization is complex and ever-changing, but you can easily understand the basics.</p><br><br>\r\n<p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing.</p>\r\n<br><br>\r\n<br><br>', '33rd-annual-conference-and-exhibition-on-non-destructive-evaluation-nde-2023', 'evn-img-5.jpg', '2023-07-23', '4:00 pm', '6:00 pm', 'Pune, India', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', 1, '2023-07-20 23:49:57', '2023-07-20 23:49:57'),
(6, '33rd Annual Conference & Exhibition on Non-Destructive Evaluation (NDE 2023)', 'The Annual Conference of Indian Society for Non-Destructive Testing (ISNT), the Official Technical Society for NDT/NDE in India, NDE 2023, is organised every year', '<p>The world of search engine optimization is complex and ever-changing, but you can easily understand the basics, and even a small amount of SEO knowledge can make a big difference. Free SEO education is also widely available on the web, including in guides like this! (Woohoo!) This guide is designed to describe all major aspects of SEO, from finding the terms and phrases (keywords) that can generate qualified traffic to your website, to making your site friendly to search engines, to building links and marketing the unique value of your site.Etiam pharetra erat sed fermentum feugiat velit mauris egestas quam ut erat justo.</p>\r\n<br><br><br>\r\n<p>Fusce eleifend donec sapien sed phase lusa pellentesque lacus.Vivamus lorem arcu semper duiac. Cras ornare arcu avamus nda leo Etiam ind arcu. Morbi justo mauris tempus pharetra interdum at congue semper purus. Lorem ipsum dolor sit.The world of search engine optimization is complex and ever-changing, but you can easily understand the basics.</p><br><br>\r\n<p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing.</p>\r\n<br><br>\r\n<br><br>', '33rd-annual-conference-and-exhibition-on-non-destructive-evaluation-nde-2023', 'evn-img-6.jpg', '2023-07-23', '4:00 pm', '6:00 pm', 'Pune, India', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', 1, '2023-07-20 23:49:57', '2023-07-20 23:49:57');

-- --------------------------------------------------------

--
-- Table structure for table `front_pages`
--

CREATE TABLE `front_pages` (
  `id` int(11) NOT NULL,
  `type` varchar(255) DEFAULT NULL,
  `title` text NOT NULL,
  `description` text DEFAULT NULL,
  `image` text DEFAULT NULL,
  `status` tinyint(4) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `front_pages`
--

INSERT INTO `front_pages` (`id`, `type`, `title`, `description`, `image`, `status`, `createdAt`, `updatedAt`) VALUES
(1, 'home', 'OUR IMPACT ON SOCIETY', '<p>Generating 60+ Students every month and 720+ Students every Year with best training and in<br>hand experience for Free of Cost in a single state.<br><br>6 to 12 Months Schedule where a students learns and earns and get explored to various<br>National &amp; International Industrial Opportunities.<br><br>Supporting National and Inter-State Industrial<br>Development by providing expertized manpower<br><br>Developing Opportunities for Training &amp; Employment for well deserved students in State<br></p>', '1689491604139-about.jpg', 1, '2023-07-11 13:14:35', '2023-07-16 12:46:16'),
(2, 'home', 'WHAT WE AER PROVIDING', '<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><strong><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Call\r\n            girl Service in Pune</span></strong></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">Pune is a bustling\r\n        city in Maharashtra that is home to numerous educational institutes and\r\n        corporate offices. With a cosmopolitan culture and a thriving nightlife, Pune\r\n        has become a popular destination for tourists and business travelers alike. To\r\n        cater to their needs and desires, the city offers a range of&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Pune call\r\n                girl</span></strong>&nbsp;services to make their stay in Pune a memorable one.</span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">About Our\r\n                Call Girls Service in Pune</span></strong></span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;For many\r\n        years, our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Pune escort service</span></strong>&nbsp;has been a reputable and well-established\r\n        business offering top-notch services to the city. We work hard to give our\r\n        valued clients the greatest experience possible, taking into account their\r\n        requirements and preferences. Beautiful and gifted young ladies who are\r\n        committed to giving our clients the best services possible make up our team.</span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Variety of\r\n                Call Girls to Choose From</span></strong></span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We provide many call girls at our Pune call girl service. We offer the ideal\r\n        partner for any occasion, whether you\'re looking for a nice night in, a night\r\n        out, or a romantic date. Our call girls are educated to meet the specific\r\n        demands of our clients and range in style from sassy and seductive to elegant\r\n        and refined. </span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Privacy and\r\n                Confidentiality Guaranteed</span></strong></span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Regarding our\r\n        clients, we recognize the value of confidentiality and privacy. For this\r\n        reason, we guarantee our clients total confidentiality and privacy when using\r\n        our call girl service in Pune. All of your personal information is kept\r\n        completely private, and our call girls are taught always to act discretely and professionally.</span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Affordable Pricing</span></strong></span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We think that\r\n        great quality and luxury shouldn\'t be prohibitively expensive. For this reason,\r\n        the cost of our services is reasonable at our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call girl in\r\n                Pune</span></strong>&nbsp;service. To accommodate our clients\' varied demands\r\n        and budgets, we provide a variety of packages. To further increase our\r\n        clients\' accessibility to our services, we occasionally provide exclusive\r\n        discounts and deals.</span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Safety and\r\n                Well-Being of Our Clients</span></strong></span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;We place the highest\r\n        priority on our client\'s safety and well-being. Our call girls get routine\r\n        health examinations, and we make sure they adhere to all safety protocols.</span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">Client\r\n                Satisfaction is Our Priority</span></strong></span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our primary\r\n        focus at our&nbsp;<strong><span style=\"font-family: Calibri, sans-serif;\">call girl Pune</span></strong>&nbsp;service is making sure our\r\n        clients are satisfied. To make sure that our clients have a wonderful and\r\n        fulfilling experience with us, we go above and beyond. We consider client\r\n        comments seriously and work hard to make improvements to our services so they\r\n        live up to our standards.</span></p>\r\n\r\n\r\n\r\n<p style=\"font-size: 16px; font-family: &quot;Times New Roman&quot;, serif; margin: 0px;\"><span style=\"font-size: 15px; font-family: Calibri, sans-serif; color: rgb(14, 16, 26);\">&nbsp;Our call girl\r\n        service in Pune is the perfect choice for anyone looking for a high-quality and\r\n        enjoyable experience in the city. With our gorgeous and talented call girls,\r\n        affordable pricing, and professional approach, we guarantee our clients an unforgettable\r\n        experience that will leave them wanting more.&nbsp;</span></p>', '1689492501323-course-1.jpg', 1, '2023-07-16 12:58:21', '2024-01-11 00:56:49');

-- --------------------------------------------------------

--
-- Table structure for table `point_history`
--

CREATE TABLE `point_history` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `points` int(11) NOT NULL,
  `type` enum('cr','dr') NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `point_history`
--

INSERT INTO `point_history` (`id`, `userId`, `points`, `type`, `createdAt`, `updatedAt`) VALUES
(1, 10, 11, 'cr', '2023-08-29 01:50:38', '2023-08-29 01:50:38'),
(2, 10, 3, 'cr', '2023-08-31 21:59:57', '2023-08-31 21:59:57'),
(3, 1, 5, 'cr', '2023-09-03 18:23:45', '2023-09-03 18:23:45');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `title` text NOT NULL,
  `sub_title` text NOT NULL,
  `long_description` longtext NOT NULL,
  `short_description` text NOT NULL,
  `image` text NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 0,
  `createdAt` int(11) NOT NULL,
  `updatedAt` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `title`, `sub_title`, `long_description`, `short_description`, `image`, `status`, `createdAt`, `updatedAt`) VALUES
(1, 'asd', 'asd', '<p>asda</p>', '<p>asdasd</p>', '1693674422334-images.jpg', 2, 2023, 2023);

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `title` text DEFAULT NULL,
  `sub_title` text DEFAULT NULL,
  `address` text DEFAULT NULL,
  `latitude` varchar(255) DEFAULT NULL,
  `longitude` varchar(255) DEFAULT NULL,
  `email` text DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `facebook_url` text DEFAULT NULL,
  `twitter_url` text DEFAULT NULL,
  `instagram_url` text DEFAULT NULL,
  `skype_url` text DEFAULT NULL,
  `linkedin_url` text DEFAULT NULL,
  `youtube_url` text DEFAULT NULL,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `title`, `sub_title`, `address`, `latitude`, `longitude`, `email`, `phone`, `facebook_url`, `twitter_url`, `instagram_url`, `skype_url`, `linkedin_url`, `youtube_url`, `createdAt`, `updatedAt`) VALUES
(1, 'asdasdasdasdasd', 'asdasdasdasd', 'RTF -04,Royal, tower market, Shipra Suncity, Indirapuram, Ghaziabad, Uttar Pradesh 201012, India', '28.6377532', '77.3780633', 'info@hiqa.in', '96098981231', 'https://www.facebook.com/', 'https://twitter.com/i/flow/login?redirect_after_login=%2F', 'https://www.instagram.com/', 'https://www.skype.com/en/', 'https://www.linkedin.com/home?original_referer=https%3A%2F%2Fwww%2Egoogle%2Ecom%2F&originalSubdomain=in', 'https://www.yuotube.com', '2023-07-13 16:56:01', '2023-07-13 20:40:42');

-- --------------------------------------------------------

--
-- Table structure for table `timings`
--

CREATE TABLE `timings` (
  `id` int(11) NOT NULL,
  `startTime` time NOT NULL,
  `endTime` time NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `timings`
--

INSERT INTO `timings` (`id`, `startTime`, `endTime`, `createdAt`, `updatedAt`) VALUES
(1, '00:00:00', '03:00:00', '2023-09-05 00:00:00', '2023-09-05 00:00:00'),
(2, '03:00:00', '06:00:00', '2023-09-05 00:00:00', '2023-09-05 00:00:00'),
(3, '06:00:00', '09:00:00', '2023-09-05 00:00:00', '2023-09-05 00:00:00'),
(4, '09:00:00', '12:00:00', '2023-09-05 00:00:00', '2023-09-05 00:00:00'),
(5, '12:00:00', '15:00:00', '2023-09-05 00:00:00', '2023-09-05 00:00:00'),
(6, '15:00:00', '18:00:00', '2023-09-05 00:00:00', '2023-09-05 00:00:00'),
(7, '18:00:00', '21:00:00', '2023-09-05 00:00:00', '2023-09-05 00:00:00'),
(8, '21:00:00', '00:00:00', '2023-09-05 00:00:00', '2023-09-05 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `topups`
--

CREATE TABLE `topups` (
  `id` int(11) NOT NULL,
  `title` text NOT NULL,
  `days` int(11) DEFAULT NULL,
  `tops` int(11) DEFAULT NULL,
  `image` text NOT NULL,
  `price` double(10,2) NOT NULL,
  `discount_price` decimal(10,2) NOT NULL,
  `discount_percent` varchar(11) NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 0,
  `is_full` tinyint(4) NOT NULL DEFAULT 0,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `topups`
--

INSERT INTO `topups` (`id`, `title`, `days`, `tops`, `image`, `price`, `discount_price`, `discount_percent`, `status`, `is_full`, `createdAt`, `updatedAt`) VALUES
(1, 'Top Listed for 1 Day', 1, 24, '', 559.00, '364.00', '35', 1, 1, '2023-08-27 00:00:00', '2023-09-05 00:43:37'),
(2, 'Top Listed for 7 Days', 7, 24, '', 3913.00, '2269.00', '42', 1, 1, '2023-08-27 00:00:00', '2023-09-05 00:43:37'),
(3, 'Top Listed for 30 Days', 30, 24, '', 16770.00, '8217.00', '51', 1, 1, '2023-08-27 00:00:00', '2023-09-05 00:43:37'),
(4, '3 TOP-UPS one ads for 3 day', 3, 3, '', 129.00, '114.00', '11', 1, 0, '2023-08-27 00:00:00', '2023-09-05 00:43:37'),
(5, '3 TOP-UPS one ads for 7 days', 7, 3, '', 430.00, '366.00', '15', 1, 0, '2023-08-27 00:00:00', '2023-09-05 00:43:37'),
(6, '5 TOP-UPS one ads day for 1 day', 1, 5, '', 129.00, '119.00', '7', 1, 0, '2023-08-27 00:00:00', '2023-09-05 00:43:37'),
(7, '5 TOP-UPS one ads day for 3 day', 3, 5, '', 344.00, '306.00', '11', 1, 0, '2023-08-27 00:00:00', '2023-09-05 00:43:37'),
(8, '5 TOP-UPS one ads day for 7 day', 7, 5, '', 688.00, '584.00', '15', 1, 0, '2023-08-27 00:00:00', '2023-09-05 00:43:37');

-- --------------------------------------------------------

--
-- Table structure for table `transactions`
--

CREATE TABLE `transactions` (
  `id` int(11) NOT NULL,
  `adId` int(11) DEFAULT NULL,
  `userId` int(11) NOT NULL,
  `topupId` int(11) DEFAULT NULL,
  `creditId` int(11) DEFAULT NULL,
  `type` text NOT NULL,
  `amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `receiptId` text DEFAULT NULL,
  `razorpay_payment_id` text DEFAULT NULL,
  `razorpay_order_id` text DEFAULT NULL,
  `razorpay_signature` text DEFAULT NULL,
  `payment_status` enum('paid','unpaid') DEFAULT 'unpaid',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `transactions`
--

INSERT INTO `transactions` (`id`, `adId`, `userId`, `topupId`, `creditId`, `type`, `amount`, `receiptId`, `razorpay_payment_id`, `razorpay_order_id`, `razorpay_signature`, `payment_status`, `createdAt`, `updatedAt`) VALUES
(1, 1, 3, 8, NULL, '0', '584.00', '247TORAX_TOPUPS_700801', 'pay_MeSBSlOzuHy80F', 'order_MeSApoOjmMhsLT', '0a8ae4236d7336fa1727530ffe149e484d4f319f2920f02f1a3b5d5ad7e48583', 'unpaid', '2023-09-20 09:43:01', '2023-09-20 09:43:01');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(25) DEFAULT NULL,
  `mobile_number` varchar(11) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `gender` varchar(255) DEFAULT NULL,
  `email_verified` tinyint(1) DEFAULT NULL,
  `role_id` int(11) DEFAULT NULL,
  `email_verified_at` datetime DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `remember_token` varchar(255) DEFAULT NULL,
  `status` tinyint(4) DEFAULT 0,
  `image` varchar(255) NOT NULL DEFAULT '',
  `last_login_at` datetime DEFAULT NULL,
  `last_login_ip` varchar(255) DEFAULT NULL,
  `notification_status` tinyint(4) DEFAULT NULL,
  `admin_approved` int(11) DEFAULT NULL,
  `device_id` varchar(255) DEFAULT NULL,
  `device_token` varchar(255) DEFAULT NULL,
  `country_code` varchar(255) DEFAULT NULL,
  `token` text DEFAULT NULL,
  `fcm_token` text DEFAULT NULL,
  `login_expire` tinyint(4) DEFAULT NULL,
  `reset_password_token` text DEFAULT NULL,
  `device_type` varchar(255) DEFAULT NULL,
  `social_type` text DEFAULT NULL,
  `social_id` text DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `state` varchar(255) DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `zipcode` varchar(255) DEFAULT NULL,
  `latitude` varchar(255) DEFAULT NULL,
  `longitude` varchar(255) DEFAULT NULL,
  `points` bigint(20) NOT NULL DEFAULT 0,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `mobile_number`, `email`, `dob`, `gender`, `email_verified`, `role_id`, `email_verified_at`, `password`, `remember_token`, `status`, `image`, `last_login_at`, `last_login_ip`, `notification_status`, `admin_approved`, `device_id`, `device_token`, `country_code`, `token`, `fcm_token`, `login_expire`, `reset_password_token`, `device_type`, `social_type`, `social_id`, `address`, `city`, `state`, `country`, `zipcode`, `latitude`, `longitude`, `points`, `created_at`, `updated_at`) VALUES
(1, 'Admin', '9609898985', 'info@247torax.com', NULL, NULL, 1, 0, '2023-07-02 12:42:09', '$2b$10$ERl1grKqEO3oigtKE.bge.ygRBZ7t634zJ445C6PmhN4ESTPsjAxO', NULL, 1, '1691914963079-asd.jpg', NULL, NULL, NULL, NULL, NULL, 'asdasdasdas', NULL, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImlhdCI6MTcwOTE0NTM4OCwiZXhwIjoxNzQwNjgxMzg4fQ.nSLi7sMtdnq8quOtT5Cc9esKak1X88lCyF6lkdAWPtY', NULL, NULL, '2ifheambyklyr3uevfhlom', 'IOS', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 5, '2023-04-09 01:39:10', '2024-02-29 00:06:28'),
(2, 'Ashish Sharma ', '8302653003', 'ashish.sharma@yopmail.com', NULL, NULL, 1, 1, '2023-08-19 10:18:01', '$2b$10$ws3l0paWO3KDC1l7Y5Li3.wPb1uMwCl9rK0IEL9htVwp248k7My/2', NULL, 1, '1692437996355-asd.jpg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjIsImlhdCI6MTY5NTI0MDk1MCwiZXhwIjoxNzI2Nzc2OTUwfQ.jc1Mf-kP9qUXStaimRvfgD5EfxF3qXZgwIp3Szmrw3A', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 289, '2023-08-19 09:52:33', '2023-09-21 01:45:50'),
(3, 'Mahi ', '9610111258', 'mahichoudhary5145@gmail.com', NULL, NULL, 1, 1, '2023-09-01 22:14:00', '$2b$10$WkF3clGagzJbF2cJbO5/wOzurO6f2y4NrWpbmOttZxTTbNGbNe5JK', NULL, 2, '1694283245207-IMG_2817.jpg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjMsImlhdCI6MTY5OTIyNjAxNywiZXhwIjoxNzMwNzYyMDE3fQ.RnpfEScnxRGb5rBuuMk2DRZ1nQUExKzhj4si13Tifo4', NULL, NULL, 'u4wfnss5bysba3jwqw6dak', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 293, '2023-09-01 22:05:29', '2023-11-06 04:43:37'),
(4, 'mahendra', '7073505140', 'mahichoudhary5145@gmail.com', NULL, NULL, 1, 1, NULL, '$2b$10$ws3l0paWO3KDC1l7Y5Li3.wPb1uMwCl9rK0IEL9htVwp248k7My/2', NULL, 1, '', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjQsImlhdCI6MTY5NDI1ODY1MywiZXhwIjoxNzI1Nzk0NjUzfQ.S8aGGmcyBpwpTS3Ry_qiClsC8fpqBVZ5Q2Z3s1Z62k0', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, '2023-09-02 12:16:38', '2023-09-09 16:54:13'),
(11, 'Ashish sharma', '8302653003', 'rajashish@yopmail.com', NULL, NULL, 1, 1, '2023-09-11 11:39:10', '$2b$10$ERl1grKqEO3oigtKE.bge.ygRBZ7t634zJ445C6PmhN4ESTPsjAxO', NULL, 1, '', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjExLCJpYXQiOjE2OTQ0MTI1NjMsImV4cCI6MTcyNTk0ODU2M30.OUSg_N-fQrW6gxKgrkdZL373jAQ7Zf87KGkAPvg754w', NULL, NULL, 'vzwxem9g1eezy2kyefnz9', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, '2023-09-11 11:37:54', '2023-10-26 20:24:31'),
(12, 'Ravi Sharma', '866666666', 'ravi.sharma@yopmail.com', NULL, NULL, NULL, 1, NULL, '$2b$10$Ls2bZAxdVXD2MMYB7QWCxePFMGn6T9lxDU8cZ0VN/Ub.U7POxYk42', NULL, 1, '', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '8w685ay32crvt6z0l5tey', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, '2023-09-16 16:16:45', '2023-09-16 16:16:45'),
(13, 'Delhi Call girls Delhi', '08527673949', 'freepostad079@gmail.com', NULL, NULL, 1, 1, '2023-11-27 13:32:33', '$2b$10$XIxpQsZwNVd/Fk/kfCTOg.4T8XDbC486NgzE8DQEQ71euURBLd8Fi', NULL, 1, '', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEzLCJpYXQiOjE3MDEwNzIxNjMsImV4cCI6MTczMjYwODE2M30.YLu6I2My5OFTjRUOeY3n2mYIegX-jmWzfOSKnH3TqO0', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, '2023-11-27 13:31:34', '2023-11-27 13:32:43'),
(14, 'mayagupta ', '09811611494', 'mayagupta234m@gmail.com', NULL, NULL, 1, 1, '2023-12-02 13:20:09', '$2b$10$X1CtIARCGeafCGqrmtuupedoXqVLWgWww2.f.FfRWwCUNcunlrZVC', NULL, 1, '1701503437880-FeWpO8OWIAE1UnK.jpg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjE0LCJpYXQiOjE3MDE1MDM0MjMsImV4cCI6MTczMzAzOTQyM30.KL--qXnYVTVk5SNqSVXDxWYS0DxcflFwpG_wMi1B3-M', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, '2023-12-02 13:18:49', '2023-12-02 13:20:37');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `ads`
--
ALTER TABLE `ads`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `title` (`title`);

--
-- Indexes for table `ads_images`
--
ALTER TABLE `ads_images`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ads_posts`
--
ALTER TABLE `ads_posts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ads_timings`
--
ALTER TABLE `ads_timings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `banners`
--
ALTER TABLE `banners`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cities`
--
ALTER TABLE `cities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `contact_us`
--
ALTER TABLE `contact_us`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `credits`
--
ALTER TABLE `credits`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `front_pages`
--
ALTER TABLE `front_pages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `point_history`
--
ALTER TABLE `point_history`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `timings`
--
ALTER TABLE `timings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `topups`
--
ALTER TABLE `topups`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `transactions`
--
ALTER TABLE `transactions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `ads`
--
ALTER TABLE `ads`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `ads_images`
--
ALTER TABLE `ads_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=127;

--
-- AUTO_INCREMENT for table `ads_posts`
--
ALTER TABLE `ads_posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `ads_timings`
--
ALTER TABLE `ads_timings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `banners`
--
ALTER TABLE `banners`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `cities`
--
ALTER TABLE `cities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `contact_us`
--
ALTER TABLE `contact_us`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `credits`
--
ALTER TABLE `credits`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `front_pages`
--
ALTER TABLE `front_pages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `point_history`
--
ALTER TABLE `point_history`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `timings`
--
ALTER TABLE `timings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `topups`
--
ALTER TABLE `topups`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `transactions`
--
ALTER TABLE `transactions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
